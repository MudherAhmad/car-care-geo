import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { planTasks } from './research-parity.mjs';

const fields = ['street', 'housenumber', 'city', 'postcode', 'country_code'];
const distanceBands = [25, 50, 100];
const sides = ['rest', 'mcp'];
const taskTypes = ['geocoding', 'routing', 'matrix'];
const absent = { status: 'not-attempted' };

function estimate(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  const n = sorted.length;
  return n === 0 ? { n: 0, median: null, p90: null } : {
    n,
    median: (sorted[Math.floor((n - 1) / 2)] + sorted[Math.ceil((n - 1) / 2)]) / 2,
    p90: sorted[Math.ceil(.9 * n) - 1]
  };
}

function countStatuses(observations) {
  const counts = new Map();
  for (const { status } of observations) counts.set(status, (counts.get(status) ?? 0) + 1);
  return Object.fromEntries(counts);
}

function geocodingMetrics(rows, side) {
  const top = rows.filter(row => row[side].status === 'ok' && row[side].value.length)
    .map(row => ({ candidate: row[side].value[0], expected: row.referenceHasPostcode ? fields : fields.filter(f => f !== 'postcode') }));
  const distances = top.map(({ candidate }) => candidate.errorMetres).filter(Number.isFinite);
  return {
    returnedCandidate: top.length,
    validReferenceDistance: distances.length,
    allSuppliedComponentsMatch: top.filter(({ candidate, expected }) =>
      expected.every(field => candidate.componentMatch[field] === true)).length,
    suppliedComponents: Object.fromEntries(fields.map(field => [field,
      top.filter(({ expected }) => expected.includes(field)).length
    ])),
    componentMissing: Object.fromEntries(fields.map(field => [field,
      top.filter(({ candidate, expected }) => expected.includes(field) && candidate.componentMatch[field] == null).length
    ])),
    confidenceMissing: top.filter(({ candidate }) => !Number.isFinite(candidate.confidence)).length,
    withinMetres: Object.fromEntries(distanceBands.map(metres => [metres,
      distances.filter(distance => distance <= metres).length
    ])),
    referenceDistanceMetres: estimate(distances)
  };
}

function compareRoadCosts(pairs, task) {
  const results = pairs.flatMap(row => {
    const count = task === 'matrix' ? row.ids.length - 1 : 1;
    const costs = side => {
      if (row[side].status !== 'ok') return [];
      return task === 'matrix' ? row[side].value : [row[side].value];
    };
    const rest = costs('rest');
    const mcp = costs('mcp');
    return Array.from({ length: count }, (_, i) => [rest[i], mcp[i]]);
  });
  const comparable = results.filter(([rest, mcp]) => rest && mcp);
  return {
    plannedEstimates: results.length,
    usableRest: results.filter(([rest]) => rest).length,
    usableMcp: results.filter(([, mcp]) => mcp).length,
    pairedDurationSecondsDelta: estimate(comparable.map(([rest, mcp]) => mcp.durationSeconds - rest.durationSeconds)),
    pairedDistanceMetresDelta: estimate(comparable.map(([rest, mcp]) => mcp.distanceMetres - rest.distanceMetres))
  };
}

function summarizeTask(task, rows) {
  const complete = rows.filter(row => sides.every(side => row[side].status === 'ok'));
  const result = {
    plannedPairs: rows.length,
    completedPairs: complete.length,
    statuses: Object.fromEntries(sides.map(side => [side, countStatuses(rows.map(row => row[side]))])),
    pairedLatencyMsDelta: estimate(complete.filter(({ mcp, rest }) =>
      Number.isFinite(mcp.latencyMs) && Number.isFinite(rest.latencyMs)).map(({ mcp, rest }) => mcp.latencyMs - rest.latencyMs))
  };
  if (task === 'geocoding') {
    result.provider = Object.fromEntries(sides.map(side => [side, geocodingMetrics(rows, side)]));
  } else {
    result.roadCosts = compareRoadCosts(rows, task);
  }
  return result;
}

const taskKey = (task, ids) => JSON.stringify([task, ids]);

export function summarizeParity(run, cases) {
  const tasks = planTasks(cases).map(({ rows, ...item }) => ({ ...item, ids: rows.map(row => row.id),
    referenceHasPostcode: rows[0].postcode !== null }));
  const pending = new Map(tasks.map(row => [taskKey(row.task, row.ids), row]));
  for (const observed of run.results) {
    const planned = pending.get(taskKey(observed.task, observed.ids));
    if (!planned || planned.rest || !sides.every(side => typeof observed[side]?.status === 'string')) {
      throw new Error('Unplanned, incomplete or duplicate observation');
    }
    for (const side of sides) planned[side] = observed[side];
  }
  for (const task of tasks) {
    for (const side of sides) task[side] ??= absent;
  }
  const strata = new Map();
  for (const row of tasks) {
    const key = row.country + ':' + row.area;
    const stratum = strata.get(key) ?? { country: row.country, area: row.area, tasks: [] };
    stratum.tasks.push(row);
    strata.set(key, stratum);
  }
  const group = rows => Object.fromEntries(taskTypes.map(task => [task, summarizeTask(task, rows.filter(row => row.task === task))]));
  return {
    mode: run.mode, referenceSha256: run.referenceSha256, discovery: run.discovery,
    creditsObserved: run.creditsObserved ?? null, deltaDirection: 'MCP minus REST',
    all: group(tasks), strata: Array.from(strata.values(), ({ country, area, tasks }) => ({ country, area, results: group(tasks) }))
  };
}

async function main() {
  const [resultsPath, referencePath] = process.argv.slice(2);
  if (!resultsPath || !referencePath) throw new Error('Usage: node scripts/research-summary.mjs results.json reference.json');
  const [results, reference] = await Promise.all([readFile(resultsPath, 'utf8'), readFile(referencePath)]);
  const run = JSON.parse(results);
  if (run.mode !== 'live' || run.referenceSha256 !== createHash('sha256').update(reference).digest('hex')) {
    throw new Error('The run must contain the SHA-256 of the supplied reference manifest');
  }
  console.log(JSON.stringify(summarizeParity(run, JSON.parse(reference)), null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
