import { locales } from './locales.mjs';
import { questionFields } from './questionnaire.mjs';
import { scenarioIds, scoreTrial, studyLocales, trialLimitSeconds } from './study-config.mjs';

const byId = id => document.getElementById(id);
const language = byId('lang');
const heading = byId('studyHeading');
const setup = byId('setup');
const task = byId('task');
const taskForm = byId('taskForm');
const followup = byId('followup');
const complete = byId('complete');
const firstSite = byId('firstSite');
const views = [setup, task, followup, complete];
const labels = () => studyLocales[language.value];
let record;
let scenarios;
let active;
let timer;

function show(view, title) {
  for (const candidate of views) candidate.hidden = candidate !== view;
  heading.textContent = title;
  heading.focus();
}

function localize() {
  const lang = language.value;
  const text = labels();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'Car Care Geo | ' + text.title;
  byId('back').href = './?lang=' + lang;
  for (const element of document.querySelectorAll('[data-copy]')) element.textContent = text[element.dataset.copy];
  const previous = firstSite.value;
  firstSite.replaceChildren(...scenarioIds.map(id => new Option(text.scenarios[id].label, id)));
  if (scenarioIds.includes(previous)) firstSite.value = previous;
}

function button(text, type = 'button') {
  const action = document.createElement('button');
  action.type = type;
  action.textContent = text;
  return action;
}

function finishTrial(pin, timedOut = false) {
  clearTimeout(timer);
  const elapsed = Math.min(trialLimitSeconds, timedOut ? trialLimitSeconds : (performance.now() - active.started) / 1000);
  active.outcome = scoreTrial(active.scenario, pin, elapsed);
  active.seconds = Math.floor(elapsed * 1000) / 1000;
  const text = labels();
  byId('taskStatus').textContent = active.outcome === 'timeout' ? text.timeout : pin === null ? text.unresolved : text.sent;
  byId('taskQuestions').replaceChildren(...questionFields(locales[record.locale], record.locale));
  byId('save').textContent = record.trials.length === 0 ? text.save : text.done;
  show(followup, text.questionTitle);
}

function startTrial() {
  const position = record.trials.length;
  const workflow = record.order[position];
  const scenario = scenarios[position];
  const text = labels();
  const site = text.scenarios[scenario];
  active = { workflow, scenario, started: performance.now(), assisted: false };
  byId('objective').textContent = site.target;
  byId('instruction').textContent = text.both + ' ' + (workflow === 'A' ? text.block : text.recovery);
  taskForm.replaceChildren();
  const finish = button(workflow === 'A' ? text.finish : text.alternate);
  finish.addEventListener('click', () => finishTrial(null));
  const actions = document.createElement('div');
  actions.className = 'study-actions';
  if (workflow === 'B') {
    const diagram = document.createElement('fieldset');
    diagram.className = 'study-diagram ' + scenario;
    const legend = document.createElement('legend');
    legend.textContent = text.pinGroup;
    diagram.append(legend);
    for (const [index, place] of site.pins.entries()) {
      const label = document.createElement('label');
      label.className = 'pin';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'pin';
      input.value = String(index);
      input.required = true;
      label.append(input, place);
      diagram.append(label);
    }
    taskForm.append(diagram);
    actions.append(button(text.review, 'submit'));
  }
  const hint = button(text.help);
  hint.className = 'secondary';
  const notice = document.createElement('p');
  notice.className = 'note';
  notice.setAttribute('role', 'status');
  hint.addEventListener('click', () => {
    active.assisted = true;
    notice.textContent = text.assistance + ' · ' + (workflow === 'A' ? text.block : site.target);
  });
  finish.className = workflow === 'B' ? 'secondary' : '';
  actions.append(finish, hint);
  taskForm.append(actions, notice);
  const number = new Intl.NumberFormat(record.locale).format(position + 1);
  show(task, text.task + ' ' + number + ' · ' + text.workflow + ' ' + workflow);
  timer = setTimeout(() => finishTrial(null, true), trialLimitSeconds * 1000);
}

setup.addEventListener('submit', event => {
  event.preventDefault();
  const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
  record = { code, locale: language.value, order: byId('order').value, status: 'started', trials: [] };
  scenarios = [firstSite.value, scenarioIds.find(id => id !== firstSite.value)];
  language.disabled = true;
  startTrial();
});

taskForm.addEventListener('submit', event => {
  event.preventDefault();
  const selectedPin = new FormData(taskForm).get('pin');
  if (selectedPin !== null) finishTrial(Number(selectedPin));
});

followup.addEventListener('submit', event => {
  event.preventDefault();
  const answers = Object.fromEntries([...new FormData(followup)].map(([key, value]) => [
    key, value === '' ? null : value === 'na' ? 'na' : Number(value)
  ]));
  const { workflow, scenario, outcome, seconds, assisted } = active;
  record.trials.push({ workflow, scenario, outcome, seconds, assisted, answers });
  if (record.trials.length === 1) {
    startTrial();
  } else {
    record.status = 'completed';
    show(complete, labels().final);
  }
});

byId('export').addEventListener('click', () => {
  const sample = { schemaVersion: 1, dataset: 'synthetic', participants: [record] };
  const url = URL.createObjectURL(new Blob([JSON.stringify(sample, null, 2) + '\n'], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'car-care-geo-survey-synthetic.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

byId('restart').addEventListener('click', () => {
  record = undefined;
  active = undefined;
  language.disabled = false;
  show(setup, labels().start);
});

language.addEventListener('change', localize);
const requested = new URLSearchParams(location.search).get('lang');
if (Object.hasOwn(studyLocales, requested)) language.value = requested;
localize();
