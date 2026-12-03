import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rmdir, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { evaluateParity, planTasks, summarizePlan } from './research-parity.mjs';
import { summarizeParity } from './research-summary.mjs';
import { categories, evaluatePolicies } from '../research-demo/policies.mjs';
import { locales } from '../research-demo/locales.mjs';
import { scoreTrial, scenarioIds, studyLocales, trialLimitSeconds } from '../research-demo/study-config.mjs';
import { summarizeSurvey } from './research-survey.mjs';
import { openPilotStore, pilotPolicy, pilotServer } from './research-pilot.mjs';

const cases = JSON.parse(await readFile(new URL('../docs/research/data/public-facilities-v1.json', import.meta.url)));
const noDelay = async () => {};
const route = { distance: 500, time: 160 };
const candidate = {
  lat: cases[0].lat, lon: cases[0].lon, street: cases[0].street,
  housenumber: cases[0].houseNumber, city: 'Paris', postcode: '75003', country_code: 'fr',
  result_type: 'building', rank: { confidence: .98 }
};

test('synthetic analysis matches prior 95% case counts', async () => {
  const counts = dataset => evaluatePolicies(dataset, .95).results.map(row => categories.map(key => row[key]));
  assert.deepEqual(counts('truth'), [[2, 6, 12, 4], [2, 0, 18, 4]]);
  assert.deepEqual(counts('coordinate'), [[4, 6, 1, 1], [3, 2, 5, 2]]);
  const html = await readFile(new URL('../research-demo/index.html', import.meta.url), 'utf8');
  for (const [language, locale] of Object.entries(locales)) {
    assert.equal(locale.questions.length, 5);
    assert.equal(locale.scale.length, 6);
    assert.deepEqual(Object.keys(locale.labels), Object.keys(locales.en.labels));
    for (const id of Object.keys(locale.labels)) assert.ok(html.includes('id="' + id + '"'));
    const paper = language === 'en' ? 'working-paper.md' : 'working-paper.' + language + '.md';
    const researchDir = new URL('../docs/research/', import.meta.url);
    const [article, overview] = await Promise.all([
      readFile(new URL(paper, researchDir), 'utf8'),
      readFile(new URL('overview.' + language + '.md', researchDir), 'utf8')
    ]);
    assert.ok(article.includes('Mudher Ahmad'));
    assert.ok(overview.includes('?lang=' + language));
  }
});


test('paired requests preserve parameter and axis order and normalize structured results', async () => {
  let mcpGeocodes = 0;
  let mcpMatrix = 0;
  async function fetchMock(url, options) {
    if (url.pathname === '/v1/mcp') {
      assert.equal(options.headers['x-api-key'], 'test');
      assert.equal(url.search, '');
      const { id, method, params } = JSON.parse(options.body);
      if (method === 'initialize') {
        return Response.json({ jsonrpc: '2.0', id, result: { protocolVersion: '2025-06-18' } }, {
          headers: { 'Mcp-Session-Id': 'mock-session' }
        });
      }
      assert.equal(options.headers['Mcp-Session-Id'], 'mock-session');
      if (method === 'notifications/initialized') {
        assert.equal(id, undefined);
        return new Response(null, { status: 202 });
      }
      if (method === 'tools/list') {
        const tools = ['geocode_structured_address', 'calculate_route', 'calculate_route_matrix'].map(name => ({ name }));
        const packet = JSON.stringify({ jsonrpc: '2.0', id, result: { tools } });
        return new Response('event: message\r\ndata: ' + packet + '\r\n\r\n', {
          headers: { 'Content-Type': 'text/event-stream' }
        });
      }
      const args = params.arguments;
      let value;
      switch (params.name) {
        case 'geocode_structured_address':
          mcpGeocodes++;
          assert.deepEqual(args.country_codes, ['fr']);
          assert.equal(args.limit, 5);
          assert.equal(args.lang, 'en');
          assert.equal(Object.hasOwn(args, 'postcode'), args.street !== cases[1].street);
          value = { results: [{ lat: candidate.lat, lon: candidate.lon, street: candidate.street }] };
          break;
        case 'calculate_route':
          assert.equal(args.traffic, 'free_flow');
          assert.deepEqual(args.waypoints[0], { lat: cases[1].lat, lon: cases[1].lon });
          value = route;
          break;
        case 'calculate_route_matrix':
          mcpMatrix++;
          assert.deepEqual(args.targets, [{ lat: cases[0].lat, lon: cases[0].lon }]);
          value = { sources_to_targets: [[route], [null]] };
          break;
        default: assert.fail('Unexpected MCP tool');
      }
      return Response.json({ jsonrpc: '2.0', id, result: { structuredContent: value } });
    }
    assert.equal(url.searchParams.get('apiKey'), 'test');
    if (url.pathname === '/v1/geocode/search') {
      assert.equal(url.searchParams.get('filter'), 'countrycode:fr');
      assert.equal(url.searchParams.get('limit'), '5');
      assert.equal(url.searchParams.has('postcode'), url.searchParams.get('street') !== cases[1].street);
      return Response.json({ results: [candidate] });
    }
    if (url.pathname === '/v1/routing') {
      assert.equal(url.searchParams.get('waypoints').split('|')[0], cases[1].lat + ',' + cases[1].lon);
      return Response.json({ features: [{ properties: route }] });
    }
    assert.equal(url.pathname, '/v1/routematrix');
    assert.deepEqual(JSON.parse(options.body).targets, [{ location: [cases[0].lon, cases[0].lat] }]);
    return Response.json({ sources_to_targets: [[route], [null]] });
  }

  const result = await evaluateParity([cases[0], { ...cases[1], postcode: null }, cases[2]], 'test', fetchMock, noDelay);
  assert.equal(result.discovery.status, 'ok');
  assert.equal(mcpGeocodes, 3);
  assert.equal(mcpMatrix, 1);
  assert.equal(result.results.length, 5);
  const [first, second, , road, matrix] = result.results;
  assert.equal(first.rest.value[0].errorMetres, 0);
  assert.equal(first.mcp.value[0].confidence, null);
  assert.equal(first.mcp.value[0].componentMatch.city, null);
  assert.deepEqual(second.order, ['mcp', 'rest']);
  assert.deepEqual(road.rest.value, road.mcp.value);
  assert.deepEqual(matrix.rest.value, matrix.mcp.value);
  assert.equal(matrix.mcp.value[1], null);
});

test('authorization failure stops discovery without recording an empty successful benchmark', async () => {
  let requests = 0;
  const result = await evaluateParity(cases, 'test', async () => {
    requests++;
    return new Response(null, { status: 401 });
  }, noDelay);
  assert.equal(result.discovery.status, 'http-error');
  assert.equal(result.discovery.code, 401);
  assert.equal(requests, 1);
  assert.deepEqual(result.results, []);
});

test('expanded reference plan is bounded and retains explicit source coverage', async () => {
  const file = new URL('../research-demo/public-facilities-v2.json', import.meta.url);
  const expanded = JSON.parse(await readFile(file, 'utf8'));
  assert.deepEqual(expanded.slice(0, cases.length), cases);
  assert.equal(expanded.length, 24);
  assert.equal(new Set(expanded.map(row => row.country)).size, 8);
  assert.equal(new Set(expanded.map(row => [row.lat, row.lon].join(','))).size, 24);
  assert.equal(expanded.filter(row => row.postcode === null).length, 5);
  assert.ok(expanded.every(row => [row.source, row.license, row.venue].every(url => new URL(url).protocol === 'https:')));
  const tasks = planTasks(expanded);
  assert.equal(tasks.filter(row => row.task === 'geocoding').length, 24);
  assert.equal(tasks.filter(row => row.task === 'routing').length, 8);
  assert.equal(tasks.filter(row => row.task === 'matrix').length, 8);
  assert.equal(tasks.find(row => row.task === 'matrix' && row.country === 'se').rows.length, 2);
  assert.equal(tasks.find(row => row.task === 'matrix' && row.country === 'au').rows.length, 3);
  assert.deepEqual(summarizePlan(expanded), {
    plannedPairs: { geocoding: 24, routing: 8, matrix: 8 },
    comparisonRequests: 80,
    matrixCellsPerInterface: 15,
    estimatedBaseCredits: 94
  });
});

test('parity CLI plans offline and protects existing output before provider requests', async () => {
  const script = fileURLToPath(new URL('./research-parity.mjs', import.meta.url));
  const manifest = fileURLToPath(new URL('../research-demo/public-facilities-v2.json', import.meta.url));
  const env = { ...process.env, GEOAPIFY_RESEARCH_KEY: '', GEOAPIFY_API_KEY: '' };
  const networkGuard = 'data:text/javascript,globalThis.fetch=()=>process.exit(79)';
  const args = ['--import', networkGuard, script];
  const temp = await mkdtemp(join(tmpdir(), 'geo-parity-'));
  const output = join(temp, 'existing.json');
  try {
    await writeFile(output, 'existing benchmark');
    const plan = JSON.parse(execFileSync(process.execPath, [...args, '--plan', manifest], { env, encoding: 'utf8' }));
    assert.equal(plan.mode, 'plan');
    assert.equal(plan.comparisonRequests, 80);
    const missing = spawnSync(process.execPath, [...args, manifest, output], { env, encoding: 'utf8' });
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /credential unavailable/);
    const existing = spawnSync(process.execPath, [...args, manifest, output], {
      env: { ...env, GEOAPIFY_RESEARCH_KEY: 'test-key' },
      encoding: 'utf8'
    });
    assert.equal(existing.status, 1);
    assert.match(existing.stderr, /EEXIST/);
    assert.equal(await readFile(output, 'utf8'), 'existing benchmark');
  } finally {
    await unlink(output);
    await rmdir(temp);
  }
});

test('paired summary counts absent requests and missing evidence separately', () => {
  const [first, second, third] = cases;
  const manifest = [{ ...first, postcode: null }, second, third];
  const ok = (value, latencyMs) => ({ status: 'ok', value, latencyMs });
  const referenceMatch = { street: true, housenumber: true, city: true, postcode: null, country_code: true };
  const restPoint = { errorMetres: 20, confidence: .98, componentMatch: referenceMatch };
  const mcpPoint = { errorMetres: 75, confidence: null, componentMatch: { ...referenceMatch, city: null } };
  const road = { distanceMetres: 500, durationSeconds: 100 };
  const run = { mode: 'mock', discovery: { status: 'ok' }, results: [
    { task: 'geocoding', ids: [first.id], rest: ok([restPoint], 20), mcp: ok([mcpPoint], 35) },
    { task: 'geocoding', ids: [second.id], rest: ok([], 15), mcp: { status: 'http-error', code: 429 } },
    { task: 'matrix', ids: [second.id, third.id, first.id],
      rest: ok([road, null], 60), mcp: ok([{ distanceMetres: 495, durationSeconds: 102 }, road], 50) }
  ] };
  const report = summarizeParity(run, manifest);
  assert.equal(report.all.geocoding.plannedPairs, 3);
  assert.equal(report.all.geocoding.completedPairs, 1);
  assert.deepEqual(report.all.geocoding.statuses.mcp, { ok: 1, 'http-error': 1, 'not-attempted': 1 });
  assert.deepEqual(report.all.geocoding.pairedLatencyMsDelta, { n: 1, median: 15, p90: 15 });
  assert.equal(report.all.geocoding.provider.rest.allSuppliedComponentsMatch, 1);
  assert.equal(report.all.geocoding.provider.rest.suppliedComponents.postcode, 0);
  assert.equal(report.all.geocoding.provider.mcp.componentMissing.city, 1);
  assert.deepEqual(report.all.geocoding.provider.mcp.withinMetres, { 25: 0, 50: 0, 100: 1 });
  assert.equal(report.all.matrix.roadCosts.plannedEstimates, 2);
  assert.deepEqual(report.all.matrix.roadCosts.pairedDurationSecondsDelta, { n: 1, median: 2, p90: 2 });
  assert.deepEqual(report.all.routing.roadCosts.pairedDurationSecondsDelta, { n: 0, median: null, p90: null });
  assert.throws(() => summarizeParity({ ...run, results: [...run.results, run.results[0]] }, manifest), /duplicate/);
});

test('study rehearsal uses the same scenario definitions and questionnaire in three languages', async () => {
  const html = await readFile(new URL('../research-demo/study.html', import.meta.url), 'utf8');
  const keys = [...html.matchAll(/data-copy="(.*?)"/g)].map(match => match[1]);
  assert.deepEqual(Object.keys(studyLocales), Object.keys(locales));
  for (const text of Object.values(studyLocales)) {
    assert.ok(keys.every(key => typeof text[key] === 'string'));
    assert.ok(text.studyImpact && text.pilotBefore && text.rights);
    assert.deepEqual(Object.keys(text.scenarios), scenarioIds);
    assert.ok(Object.values(text.scenarios).every(site => site.pins.length === 2));
  }
  assert.equal(scoreTrial('dock', 0, 7), 'correct');
  assert.equal(scoreTrial('courtyard', 0, 10), 'incorrect');
  assert.equal(scoreTrial('courtyard', null, 10), 'unresolved');
  assert.equal(scoreTrial('courtyard', 1, trialLimitSeconds), 'timeout');
});

const trial = (workflow, outcome, seconds = 12) => ({
  workflow, scenario: workflow === 'A' ? 'dock' : 'courtyard', outcome, seconds, assisted: null,
  answers: { q1: 5, q2: 'na', q3: 3, q4: null, q5: 1 }
});
const person = (i, order, a, b, status = 'completed') => ({
  code: String(i).padStart(12, '0'), locale: ['en', 'sv', 'ar'][i % 3], order, status,
  trials: [...order].map(workflow => workflow === 'A' ? a : b).filter(Boolean)
});

test('survey report preserves paired uncertainty, sparse groups and missing denominators', () => {
  const input = {
    schemaVersion: 1,
    dataset: 'synthetic',
    participants: [
      person(1, 'AB', trial('A', 'correct', 33), trial('B', 'correct', 30)),
      person(2, 'BA', trial('A', 'correct', 10), trial('B', 'correct', 15)),
      person(3, 'AB', trial('A', 'correct'), trial('B', 'incorrect')),
      person(4, 'BA', trial('A', 'incorrect'), trial('B', 'correct')),
      person(5, 'AB', trial('A', 'incorrect'), trial('B', 'correct')),
      person(6, 'BA', trial('A', 'incorrect'), trial('B', 'incorrect')),
      person(7, 'AB', trial('A', 'unresolved'), trial('B', 'correct')),
      person(8, 'BA', null, trial('B', 'timeout', 90), 'started'),
      person(9, 'BA', null, null, 'withdrawn'),
      person(10, 'AB', null, null, 'enrolled')
    ]
  };
  const report = summarizeSurvey(input);
  assert.equal(report.dataset, 'synthetic');
  assert.deepEqual(report.participantCounts, {
    enrolled: 10, startedKnown: 8, completed: 7, withdrawn: 1, recordedPairs: 7, unpairedWithTrial: 1
  });
  assert.deepEqual(report.feasibility, {
    workflow: 'B', correctlyRecovered: 5, recordedTrials: 8, proportion: 5 / 8
  });
  assert.deepEqual(report.primary.counts, { both: 2, aOnly: 1, bOnly: 2, neither: 1 });
  assert.equal(report.primary.pairedRiskDifferenceBMinusA.estimate, 1 / 6);
  assert.equal(report.primary.exploratoryExactMcNemarP, 1);
  assert.equal(report.sensitivity.pairedRiskDifferenceBMinusA.n, 7);
  assert.ok(Math.abs(report.sensitivity.exploratoryExactMcNemarP - 0.625) < 1e-12);
  assert.deepEqual(report.pairedMedianTimeSecondsBMinusA, { n: 2, estimate: 1, percentile95: [-3, 5] });
  assert.equal(report.workflows.B.outcomes.timeout, 1);
  assert.deepEqual(report.workflows.B.elapsedSecondsByOutcome.timeout, { n: 1, median: 90 });
  assert.equal(report.workflows.B.itemCounts.q2.na, 8);
  assert.equal(report.workflows.B.itemCounts.q4.missing, 8);
  assert.equal(report.workflows.B.itemApplicableDenominator.q2, 0);
  assert.equal(report.workflows.B.itemApplicableDenominator.q5, 8);
  assert.deepEqual(report.exploratory.locale, { suppressed: true, groups: [] });
  assert.deepEqual(report.exploratory.order, { suppressed: true, groups: [] });
  assert.equal(JSON.stringify(report).includes(input.participants[0].code), false);
  assert.deepEqual(summarizeSurvey(input), report);
});

test('survey input rejects unexpected identity fields, duplicate codes and mismatched workflow order', () => {
  const row = person(1, 'AB', trial('A', 'unresolved'), trial('B', 'correct'));
  const dataset = participants => ({ schemaVersion: 1, dataset: 'synthetic', participants });
  assert.throws(() => summarizeSurvey(dataset([{ ...row, name: 'test' }])), /unexpected field/);
  assert.throws(() => summarizeSurvey(dataset([row, row])), /Invalid code/);
  assert.throws(() => summarizeSurvey(dataset([{ ...row, order: 'BA' }])), /trial order/);
  const report = summarizeSurvey(dataset([]));
  assert.equal(report.feasibility.proportion, null);
  assert.equal(report.primary.pairedRiskDifferenceBMinusA.estimate, null);
  assert.equal(report.sensitivity.exploratoryExactMcNemarP, null);
});

test('facilitated pilot confirms storage, prevents replay and withdraws without exporting the receipt', async () => {
  const policy = pilotPolicy({ controller: 'Test fixture', contact: 'example.invalid', retentionDays: 2 });
  let now = Date.parse('2026-12-03T08:00:00Z');
  const directory = await mkdtemp(join(tmpdir(), 'geo-pilot-'));
  const database = join(directory, 'test.sqlite');
  const store = openPilotStore(database, () => now);
  const server = pilotServer(store, policy).listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  const send = async (path, body, requestOrigin = origin) => (await fetch(origin + '/api/study/' + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: requestOrigin },
    body: JSON.stringify(body)
  })).status;
  const pilotParticipant = person(25, 'AB', trial('A', 'unresolved'), trial('B', 'correct'));
  const request = { consent: policy.policyId, consentedAt: now, participant: pilotParticipant, withdrawalCode: 'AB'.repeat(16) };
  try {
    const page = await (await fetch(origin + '/study.html')).text();
    assert.ok(page.includes(policy.policyId));
    assert.equal(await send('complete', request, 'https://other.invalid'), 403);
    assert.equal(await send('complete', { ...request, consent: 'wrong' }), 400);
    assert.equal(await send('complete', request), 201);
    assert.equal(await send('complete', request), 200);
    assert.equal(await send('complete', { ...request, withdrawalCode: 'AD'.repeat(16) }), 409);
    assert.equal(await send('complete', {
      ...request, withdrawalCode: 'AC'.repeat(16), participant: { ...pilotParticipant, name: 'test' }
    }), 400);
    const exported = store.exportDataset();
    assert.equal(exported.participants.length, 1);
    assert.equal(JSON.stringify(exported).includes(request.withdrawalCode), false);
    const reopened = openPilotStore(database, () => now);
    try {
      assert.deepEqual(reopened.exportDataset(), exported);
    } finally {
      reopened.close();
    }
    assert.equal(await send('withdraw', { withdrawalCode: request.withdrawalCode }), 200);
    assert.equal(await send('withdraw', { withdrawalCode: request.withdrawalCode }), 200);
    assert.equal(await send('complete', request), 409);
    const withdrawn = store.exportDataset();
    assert.deepEqual(withdrawn.participants, []);
    assert.equal(summarizeSurvey(withdrawn).participantCounts.withdrawn, 1);
    now += 3 * 86_400_000;
    assert.equal(await send('complete', request), 409);
    assert.equal(store.exportDataset().withdrawnCount, 0);
  } finally {
    await new Promise(resolve => server.close(resolve));
    store.close();
    await unlink(database);
    await rmdir(directory);
  }
});
