import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { evaluateParity } from './research-parity.mjs';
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

test('synthetic analysis matches prior 95% case counts', () => {
  const counts = dataset => evaluatePolicies(dataset, .95).results.map(row => categories.map(key => row[key]));
  assert.deepEqual(counts('truth'), [[2, 6, 12, 4], [2, 0, 18, 4]]);
  assert.deepEqual(counts('coordinate'), [[4, 6, 1, 1], [3, 2, 5, 2]]);
  const html = awaitableHtml;
  for (const locale of Object.values(locales)) {
    assert.equal(locale.questions.length, 5);
    assert.equal(locale.scale.length, 6);
    for (const id of Object.keys(locale.labels)) assert.ok(html.includes('id="' + id + '"'));
  }
});

const awaitableHtml = await readFile(new URL('../research-demo/index.html', import.meta.url), 'utf8');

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

  const result = await evaluateParity(cases.slice(0, 3), 'test', fetchMock, noDelay);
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
