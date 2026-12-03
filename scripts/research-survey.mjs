import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { locales } from '../research-demo/locales.mjs';
import { scenarioIds } from '../research-demo/study-config.mjs';

const workflows = ['A', 'B'];
const outcomes = ['correct', 'incorrect', 'unresolved', 'timeout'];
const adjudicated = ['correct', 'incorrect'];
const stages = ['enrolled', 'started', 'completed', 'withdrawn'];
const responseOptions = [1, 2, 3, 4, 5, 'na', null];
const itemIds = locales.en.questions.map((_, index) => 'q' + (index + 1));
const resamples = 2000;

function requireShape(value, allowed, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).some(key => !allowed.includes(key))) {
    throw new Error('Invalid or unexpected field in ' + label);
  }
}

export function validateSurvey(input) {
  requireShape(input, ['schemaVersion', 'dataset', 'participants', 'withdrawnCount'], 'study');
  if (input.schemaVersion !== 1 || !['synthetic', 'participant-pilot'].includes(input.dataset) || !Array.isArray(input.participants)) {
    throw new Error('Expected study schema version 1, dataset type and participant list');
  }
  if (input.withdrawnCount !== undefined && (!Number.isSafeInteger(input.withdrawnCount) || input.withdrawnCount < 0)) {
    throw new Error('Invalid aggregate withdrawal count');
  }
  const codes = new Set();
  for (const [index, person] of input.participants.entries()) {
    const label = 'participant row ' + (index + 1);
    requireShape(person, ['code', 'locale', 'order', 'status', 'trials'], label);
    if (typeof person.code !== 'string' || !/^[0-9A-F]{12}$/.test(person.code) || codes.has(person.code) ||
        !Object.hasOwn(locales, person.locale) || !['AB', 'BA'].includes(person.order) ||
        !stages.includes(person.status) || !Array.isArray(person.trials) || person.trials.length > 2) {
      throw new Error('Invalid code, locale, order, status or trials in ' + label);
    }
    codes.add(person.code);
    const n = person.trials.length;
    if (((person.status === 'enrolled' || person.status === 'withdrawn') && n !== 0) ||
        (person.status === 'completed' && n !== 2)) {
      throw new Error('Trial count conflicts with status in ' + label);
    }
    const seenScenarios = new Set();
    for (const [position, trial] of person.trials.entries()) {
      requireShape(trial, ['workflow', 'scenario', 'outcome', 'seconds', 'assisted', 'answers'], label + ' trial');
      requireShape(trial.answers, itemIds, label + ' answers');
      if (trial.workflow !== person.order[position] || !scenarioIds.includes(trial.scenario) ||
          seenScenarios.has(trial.scenario) || !outcomes.includes(trial.outcome) ||
          (trial.seconds !== null && (!Number.isFinite(trial.seconds) || trial.seconds < 0)) ||
          ![true, false, null].includes(trial.assisted) ||
          itemIds.some(id => !responseOptions.includes(trial.answers[id]))) {
        throw new Error('Invalid scenario, trial order, outcome, duration, assistance or answer in ' + label);
      }
      seenScenarios.add(trial.scenario);
    }
  }
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2;
}

function mean(values) {
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function pairedEstimate(differences, statistic) {
  const n = differences.length;
  if (!n) return { n, estimate: null, percentile95: null };
  const estimate = statistic(differences);
  if (n < 2) return { n, estimate, percentile95: null };
  let state = 0x8feb206b;
  const estimates = [];
  for (let replicate = 0; replicate < resamples; replicate++) {
    const sample = [];
    for (let index = 0; index < n; index++) {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      sample.push(differences[Math.floor(state / 0x100000000 * n)]);
    }
    estimates.push(statistic(sample));
  }
  estimates.sort((a, b) => a - b);
  return { n, estimate, percentile95: [estimates[Math.ceil(.025 * resamples) - 1], estimates[Math.ceil(.975 * resamples) - 1]] };
}

function exactMcNemar(aOnly, bOnly) {
  const discordant = aOnly + bOnly;
  if (!discordant) return null;
  let logProbability = -discordant * Math.LN2;
  let tail = Math.exp(logProbability);
  for (let k = 1; k <= Math.min(aOnly, bOnly); k++) {
    logProbability += Math.log(discordant - k + 1) - Math.log(k);
    tail += Math.exp(logProbability);
  }
  return Math.min(1, 2 * tail);
}

function compareCompletion(pairs, includeAllRecorded) {
  const qualifying = includeAllRecorded ? pairs : pairs.filter(pair => pair.every(trial => adjudicated.includes(trial.outcome)));
  const counts = { both: 0, aOnly: 0, bOnly: 0, neither: 0 };
  const differences = qualifying.map(([a, b]) => {
    const aCorrect = a.outcome === 'correct';
    const bCorrect = b.outcome === 'correct';
    if (aCorrect && bCorrect) counts.both++;
    else if (aCorrect) counts.aOnly++;
    else if (bCorrect) counts.bOnly++;
    else counts.neither++;
    return Number(bCorrect) - Number(aCorrect);
  });
  return {
    counts,
    pairedRiskDifferenceBMinusA: pairedEstimate(differences, mean),
    exploratoryExactMcNemarP: exactMcNemar(counts.aOnly, counts.bOnly)
  };
}

function countOptions(rows, options, valueOf) {
  const counts = Object.fromEntries(options.map(option => [option ?? 'missing', 0]));
  for (const row of rows) counts[valueOf(row) ?? 'missing']++;
  return counts;
}

function describeWorkflow(trials) {
  const elapsedSecondsByOutcome = Object.fromEntries(outcomes.map(outcome => {
    const times = trials.filter(trial => trial.outcome === outcome && trial.seconds !== null).map(trial => trial.seconds);
    return [outcome, { n: times.length, median: times.length ? median(times) : null }];
  }));
  return {
    observed: trials.length,
    outcomes: countOptions(trials, outcomes, trial => trial.outcome),
    elapsedSecondsByOutcome,
    assistance: countOptions(trials, [true, false, null], trial => trial.assisted),
    itemCounts: Object.fromEntries(itemIds.map(id => [id, countOptions(trials, responseOptions, trial => trial.answers[id])])),
    itemApplicableDenominator: Object.fromEntries(itemIds.map(id => [id, trials.filter(trial => Number.isInteger(trial.answers[id])).length]))
  };
}

function exploratoryGroups(pairedPeople, attribute, groups) {
  const counts = groups.map(group => {
    const rows = pairedPeople.filter(person => person[attribute] === group &&
      person.trials.every(trial => adjudicated.includes(trial.outcome)));
    const correctByWorkflow = workflow => rows.filter(person =>
      person.trials.some(trial => trial.workflow === workflow && trial.outcome === 'correct')).length;
    return { group, paired: rows.length, aCorrect: correctByWorkflow('A'), bCorrect: correctByWorkflow('B') };
  });
  if (counts.some(group => group.paired > 0 && group.paired < 5)) return { suppressed: true, groups: [] };
  return { suppressed: false, groups: counts.filter(group => group.paired > 0) };
}

export function summarizeSurvey(input) {
  validateSurvey(input);
  const people = input.participants.filter(person => person.status !== 'withdrawn');
  const pairedPeople = people.filter(person => person.trials.length === 2);
  const pairs = pairedPeople.map(person => workflows.map(workflow => person.trials.find(trial => trial.workflow === workflow)));
  const correctlyCompletedTimes = pairs.filter(pair => pair.every(trial => trial.outcome === 'correct' && trial.seconds !== null));
  const trials = people.flatMap(person => person.trials);
  const workflowReports = Object.fromEntries(workflows.map(workflow => [
    workflow, describeWorkflow(trials.filter(trial => trial.workflow === workflow))
  ]));
  const { observed, outcomes: { correct } } = workflowReports.B;
  return {
    schemaVersion: 1,
    dataset: input.dataset,
    participantCounts: {
      enrolled: input.participants.length + (input.withdrawnCount ?? 0),
      startedKnown: people.filter(person => person.status === 'started' || person.status === 'completed').length,
      completed: people.filter(person => person.status === 'completed').length,
      withdrawn: input.participants.length - people.length + (input.withdrawnCount ?? 0),
      recordedPairs: pairs.length,
      unpairedWithTrial: people.filter(person => person.trials.length === 1).length
    },
    feasibility: {
      workflow: 'B',
      correctlyRecovered: correct,
      recordedTrials: observed,
      proportion: observed ? correct / observed : null
    },
    primary: compareCompletion(pairs, false),
    sensitivity: compareCompletion(pairs, true),
    pairedMedianTimeSecondsBMinusA: pairedEstimate(correctlyCompletedTimes.map(([a, b]) => b.seconds - a.seconds), median),
    workflows: workflowReports,
    exploratory: {
      order: exploratoryGroups(pairedPeople, 'order', ['AB', 'BA']),
      locale: exploratoryGroups(pairedPeople, 'locale', Object.keys(locales))
    }
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node scripts/research-survey.mjs <study-input.json>');
    let input;
    try {
      input = JSON.parse(await readFile(process.argv[2], 'utf8'));
    } catch {
      throw new Error('Could not read the study JSON. Check the file path and JSON format.');
    }
    process.stdout.write(JSON.stringify(summarizeSurvey(input), null, 2) + '\n');
  } catch (error) {
    process.stderr.write(error.message + '\n');
    process.exitCode = 1;
  }
}
