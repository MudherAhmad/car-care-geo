import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { evaluateParity, planTasks } from './research-parity.mjs';
import { summarizeParity } from './research-summary.mjs';
import { categories, evaluatePolicies } from '../research-demo/policies.mjs';
import { locales } from '../research-demo/locales.mjs';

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
