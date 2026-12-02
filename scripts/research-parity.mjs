import { createHash } from 'node:crypto';
import { open, readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const origin = 'https://api.geoapify.com';
const protocol = '2025-06-18';
const toolNames = ['geocode_structured_address', 'calculate_route', 'calculate_route_matrix'];
const travel = { mode: 'drive', type: 'balanced', traffic: 'free_flow', units: 'metric' };
const validPoint = ({ lat, lon }) => Number.isFinite(lat) && Number.isFinite(lon) &&
  Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
const numberOrNull = value => Number.isFinite(value) && value >= 0 ? value : null;
const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');

class EvaluationError extends Error {
  constructor(status, code) {
    super(status);
    this.status = status;
    this.code = code;
  }
}

function distanceMetres(a, b) {
  const rad = Math.PI / 180;
  const h = Math.sin((b.lat - a.lat) * rad / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2;
  return 6371000 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
}

function candidates(data, reference) {
  if (!Array.isArray(data?.results)) throw new EvaluationError('response-schema');
  return data.results.map(candidate => {
    if (!candidate || typeof candidate !== 'object') throw new EvaluationError('response-schema');
    const fields = {
      street: reference.street, housenumber: reference.houseNumber, city: reference.city,
      postcode: reference.postcode, country_code: reference.country
    };
    const componentMatch = Object.fromEntries(Object.entries(fields).map(([field, expected]) => [
      field, expected === null || candidate[field] == null ? null : normalize(candidate[field]) === normalize(expected)
    ]));
    return {
      pointValid: validPoint(candidate),
      errorMetres: validPoint(candidate) ? distanceMetres(reference, candidate) : null,
      componentMatch,
      confidence: numberOrNull(candidate.rank?.confidence),
      resultType: typeof candidate.result_type === 'string' ? candidate.result_type : null
    };
  });
}

function estimate(data) {
  const distanceMetres = numberOrNull(data?.distance);
  const durationSeconds = numberOrNull(data?.time);
  if (distanceMetres === null || durationSeconds === null) return null;
  return { distanceMetres, durationSeconds };
}

function matrix(data, count) {
  const rows = data?.sources_to_targets;
  if (!Array.isArray(rows) || rows.length !== count ||
      rows.some(row => !Array.isArray(row) || row.length !== 1)) {
    throw new EvaluationError('response-schema');
  }
  return rows.map(([cell]) => estimate(cell));
}

export function planTasks(cases) {
  if (!Array.isArray(cases) || cases.length < 1 || cases.length > 24) {
    throw new Error('Provide one to twenty-four public reference cases');
  }
  const ids = new Set();
  const areas = new Map();
  const tasks = [];
  for (const row of cases) {
    if (!row || row.publicLocation !== true || !validPoint(row) || typeof row.country !== 'string' ||
        !/^[a-z]{2}$/.test(row.country) ||
        !['id', 'street', 'houseNumber', 'city', 'source', 'license'].every(
          field => typeof row[field] === 'string' && row[field].trim().length > 0
        ) || (row.postcode !== null && (typeof row.postcode !== 'string' || !row.postcode.trim())) ||
        (row.area !== undefined && (typeof row.area !== 'string' || !row.area.trim())) ||
        ids.has(row.id)) throw new Error('Invalid public reference case');
    ids.add(row.id);
    const area = row.area ?? row.city;
    const key = row.country + ':' + area;
    const points = areas.get(key) ?? [];
    if (points.length < 3) points.push(row);
    areas.set(key, points);
    tasks.push({ task: 'geocoding', country: row.country, area, rows: [row] });
  }
  for (const [target, ...sources] of areas.values()) {
    if (sources.length === 0) continue;
    const context = { country: target.country, area: target.area ?? target.city };
    tasks.push({ ...context, task: 'routing', rows: [sources[0], target] });
    tasks.push({ ...context, task: 'matrix', rows: [...sources, target] });
  }
  return tasks;
}

export function summarizePlan(cases) {
  const tasks = planTasks(cases);
  const plannedPairs = { geocoding: 0, routing: 0, matrix: 0 };
  let matrixCellsPerInterface = 0;
  for (const { task, rows } of tasks) {
    plannedPairs[task]++;
    if (task === 'matrix') matrixCellsPerInterface += rows.length - 1;
  }
  return {
    plannedPairs,
    comparisonRequests: tasks.length * 2,
    matrixCellsPerInterface,
    estimatedBaseCredits: 2 * (plannedPairs.geocoding + plannedPairs.routing + matrixCellsPerInterface)
  };
}

function createClient(key, fetchImpl) {
  let id = 0;
  let session;
  let version = protocol;

  async function request(url, options) {
    const response = await fetchImpl(url, {
      ...options, redirect: 'error', signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new EvaluationError('http-error', response.status);
    return response;
  }

  async function rest(path, query, body) {
    const url = new URL(path, origin);
    url.search = new URLSearchParams({ ...query, apiKey: key });
    const options = body ? {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    } : {};
    return (await request(url, options)).json();
  }

  async function rpc(method, params, notification = false) {
    const headers = {
      Accept: 'application/json, text/event-stream', 'Content-Type': 'application/json',
      'x-api-key': key, 'MCP-Protocol-Version': version
    };
    if (session) headers['Mcp-Session-Id'] = session;
    const callId = notification ? undefined : ++id;
    const response = await request(new URL('/v1/mcp', origin), {
      method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', id: callId, method, params })
    });
    if (notification) return;
    if (method === 'initialize') session = response.headers.get('mcp-session-id');
    const payload = await readRpcResponse(response, callId);
    if (payload.error) throw new EvaluationError('rpc-error', payload.error.code);
    if (!payload.result) throw new EvaluationError('response-schema');
    return payload.result;
  }

  return {
    rest,
    initialize: async () => {
      const result = await rpc('initialize', {
        protocolVersion: protocol, capabilities: {}, clientInfo: { name: 'car-care-geo-research', version: '1.0' }
      });
      if (result.protocolVersion !== protocol) throw new EvaluationError('protocol-version');
      version = result.protocolVersion;
      await rpc('notifications/initialized', undefined, true);
      const tools = new Set();
      let cursor;
      do {
        const result = await rpc('tools/list', cursor ? { cursor } : {});
        if (!Array.isArray(result.tools)) throw new EvaluationError('response-schema');
        for (const tool of result.tools) tools.add(tool.name);
        if (result.nextCursor && result.nextCursor === cursor) throw new EvaluationError('discovery-cursor');
        cursor = result.nextCursor;
      } while (cursor && !toolNames.every(tool => tools.has(tool)) && id <= 11);
      if (!toolNames.every(tool => tools.has(tool))) throw new EvaluationError('tools-unavailable');
      return { protocolVersion: version, requiredTools: toolNames };
    },
    call: async (name, args) => {
      const result = await rpc('tools/call', { name, arguments: args });
      if (result.isError) throw new EvaluationError('tool-error');
      if (!result.structuredContent) throw new EvaluationError('response-schema');
      return result.structuredContent;
    }
  };
}

async function readRpcResponse(response, id) {
  if (!response.headers.get('content-type')?.includes('text/event-stream')) {
    const payload = await response.json();
    if (payload?.jsonrpc !== '2.0' || payload.id !== id) throw new EvaluationError('response-schema');
    return payload;
  }
  const decoder = new TextDecoder();
  const reader = response.body.getReader();
  let buffer = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      if (buffer.length > 2_000_000) throw new EvaluationError('response-too-large');
      const frames = buffer.split(/\r?\n\r?\n/);
      buffer = frames.pop();
      if (done && buffer.trim()) frames.push(buffer);
      for (const frame of frames) {
        const data = frame.split(/\r?\n/).filter(line => line.startsWith('data:'))
          .map(line => line.slice(5).replace(/^ /, '')).join('\n');
        if (data) {
          const message = JSON.parse(data);
          if (message.jsonrpc === '2.0' && message.id === id) return message;
        }
      }
      if (done) throw new EvaluationError('response-schema');
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

export async function evaluateParity(cases, key, fetchImpl = fetch, pause = delay) {
  const planned = planTasks(cases);
  const client = createClient(key, fetchImpl);
  const results = [];
  let stopped = false;

  async function observe(operation) {
    if (stopped) return { status: 'not-attempted' };
    const start = performance.now();
    try {
      return { status: 'ok', value: await operation(), latencyMs: performance.now() - start };
    } catch (error) {
      const status = error instanceof EvaluationError ? error.status : 'transport-or-json-error';
      const code = error instanceof EvaluationError ? error.code : undefined;
      stopped = status === 'http-error' && [401, 403, 429].includes(code);
      return { status, code, latencyMs: performance.now() - start };
    }
  }

  const discovery = await observe(client.initialize);
  if (discovery.status !== 'ok') return { discovery, results };

  async function pair(task, ids, rest, mcp) {
    const order = results.length % 2 === 0 ? ['rest', 'mcp'] : ['mcp', 'rest'];
    const actions = { rest, mcp };
    const observations = {};
    for (const side of order) {
      observations[side] = await observe(actions[side]);
      if (!stopped) await pause(350);
    }
    results.push({ task, ids, order, ...observations });
  }

  for (const { task, rows } of planned) {
    if (stopped) break;
    const ids = rows.map(row => row.id);
    if (task === 'geocoding') {
      const [row] = rows;
      const address = { housenumber: row.houseNumber, street: row.street, city: row.city, limit: 5, lang: 'en' };
      if (row.postcode !== null) address.postcode = row.postcode;
      await pair(task, ids,
        async () => candidates(await client.rest('/v1/geocode/search', {
          ...address, filter: 'countrycode:' + row.country, format: 'json'
        }), row),
        async () => candidates(await client.call('geocode_structured_address', {
          ...address, country_codes: [row.country]
        }), row));
    } else if (task === 'routing') {
      const waypoints = rows.map(({ lat, lon }) => ({ lat, lon }));
      await pair(task, ids,
        async () => {
          const route = await client.rest('/v1/routing', {
            ...travel, waypoints: waypoints.map(({ lat, lon }) => [lat, lon].join(',')).join('|')
          });
          if (!Array.isArray(route?.features)) throw new EvaluationError('response-schema');
          return estimate(route.features[0]?.properties);
        },
        async () => estimate(await client.call('calculate_route', {
          ...travel, waypoints, geometry_scope: 'none', include_instructions: false
        })));
    } else {
      const sources = rows.slice(0, -1);
      const target = rows.at(-1);
      const point = ({ lat, lon }) => ({ lat, lon });
      const location = ({ lat, lon }) => ({ location: [lon, lat] });
      await pair(task, ids,
        async () => matrix(await client.rest('/v1/routematrix', {}, {
          ...travel, sources: sources.map(location), targets: [location(target)]
        }), sources.length),
        async () => matrix(await client.call('calculate_route_matrix', {
          ...travel, sources: sources.map(point), targets: [point(target)]
        }), sources.length));
    }
  }
  return { discovery, results };
}

async function main() {
  const [first, second, ...extra] = process.argv.slice(2);
  if (!first || !second || extra.length) {
    throw new Error('Use --plan <manifest> or <manifest> <new-output>');
  }
  const planOnly = first === '--plan';
  const reference = await readFile(planOnly ? second : first);
  const cases = JSON.parse(reference);
  const referenceSha256 = createHash('sha256').update(reference).digest('hex');
  if (planOnly) {
    console.log(JSON.stringify({ mode: 'plan', referenceSha256, ...summarizePlan(cases) }, null, 2));
    return;
  }
  const key = process.env.GEOAPIFY_RESEARCH_KEY?.trim() || process.env.GEOAPIFY_API_KEY?.trim();
  if (!key) throw new Error('Geoapify research credential unavailable. No provider request was attempted.');
  planTasks(cases);
  const output = await open(second, 'wx');
  let result;
  try {
    result = await evaluateParity(cases, key);
    await output.writeFile(JSON.stringify({
      mode: 'live', timestamp: new Date().toISOString(), referenceSha256, creditsObserved: null, ...result
    }, null, 2) + '\n');
  } finally {
    await output.close();
  }
  if (result.discovery.status !== 'ok' || result.results.some(row => (
    row.rest.status !== 'ok' || row.mcp.status !== 'ok'
  ))) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(error instanceof SyntaxError ? 'Input is not valid JSON' : error.message);
    process.exitCode = 1;
  });
}
