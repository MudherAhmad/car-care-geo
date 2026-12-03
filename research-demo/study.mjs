import { locales } from './locales.mjs';
import { questionFields } from './questionnaire.mjs';
import { instrumentVersion, scenarioIds, scoreTrial, studyLocales, trialLimitSeconds } from './study-config.mjs';

const byId = id => document.getElementById(id);
const language = byId('lang');
const heading = byId('studyHeading');
const setup = byId('setup');
const task = byId('task');
const taskForm = byId('taskForm');
const followup = byId('followup');
const complete = byId('complete');
const ended = byId('ended');
const firstSite = byId('firstSite');
const views = [setup, task, followup, complete, ended];
const labels = () => studyLocales[language.value];
const pilot = JSON.parse(byId('pilotConfig').textContent);
const storageKey = 'car-care-geo-study:' + (pilot?.policyId ?? 'rehearsal') + ':' + instrumentVersion;
let session;
let timer;
let busy = false;

function saveSession() {
  try {
    if (session) sessionStorage.setItem(storageKey, JSON.stringify(session));
    else sessionStorage.removeItem(storageKey);
  } catch {
    // The current page remains usable when the browser blocks storage.
  }
}

function restoreSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (saved && Object.hasOwn(studyLocales, saved.record?.locale) && ['ready', 'task', 'followup', 'complete'].includes(saved.phase)
        && ['AB', 'BA'].includes(saved.record.order) && scenarioIds.includes(saved.firstSite) &&
        Array.isArray(saved.record.trials) && saved.active) return saved;
  } catch {
    return undefined;
  }
}

function show(view, title) {
  for (const candidate of views) candidate.hidden = candidate !== view;
  heading.textContent = title;
  heading.focus();
  byId('discard').hidden = !session || (pilot && session.attempted);
}

function localize() {
  const lang = language.value;
  const text = labels();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'Car Care Geo | ' + text.title;
  byId('back').href = './?lang=' + lang;
  for (const element of document.querySelectorAll('[data-copy]')) element.textContent = text[element.dataset.copy];
  byId('studyInfo').textContent = pilot ? text.pilotBefore : text.before;
  byId('start').textContent = pilot ? text.consent : text.start;
  if (pilot) {
    const details = byId('pilotDetails');
    details.hidden = false;
    details.replaceChildren(...[
      text.coordinator + ' · ' + pilot.controller + ' · ' + pilot.contact,
      text.retention + ' · ' + new Intl.NumberFormat(lang).format(pilot.retentionDays),
      text.studyImpact,
      text.rights
    ].map(copy => Object.assign(document.createElement('p'), { className: 'note', textContent: copy })));
  }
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

function beginNextTrial() {
  const index = session.record.trials.length;
  const scenario = index === 0 ? session.firstSite : scenarioIds.find(id => id !== session.firstSite);
  session.active = { workflow: session.record.order[index], scenario, assisted: false, pin: null, answers: {} };
  session.phase = 'ready';
  saveSession();
  renderTask();
}

function finishTrial(pin) {
  if (session.phase !== 'task') return;
  clearInterval(timer);
  const active = session.active;
  const elapsed = Math.min(trialLimitSeconds, Math.max(0, (Date.now() - active.started) / 1000));
  active.outcome = scoreTrial(active.scenario, pin, elapsed);
  active.seconds = Math.floor(elapsed * 1000) / 1000;
  active.pin = active.outcome === 'timeout' ? null : pin;
  session.phase = 'followup';
  saveSession();
  renderFollowup();
}

function updateClock() {
  const seconds = Math.max(0, Math.ceil((session.active.started + trialLimitSeconds * 1000 - Date.now()) / 1000));
  byId('seconds').textContent = new Intl.NumberFormat(session.record.locale).format(seconds);
  byId('clock').toggleAttribute('data-near-end', seconds <= 15);
  if (!seconds) finishTrial(null);
}

function renderTask() {
  const { active, phase, record } = session;
  const { workflow, scenario } = active;
  const text = labels();
  const site = text.scenarios[scenario];
  const ready = phase === 'ready';
  byId('objective').textContent = site.target;
  byId('instruction').textContent = text.both + ' ' + (workflow === 'A' ? text.block : text.recovery);
  byId('begin').hidden = !ready;
  byId('clock').hidden = ready;
  taskForm.hidden = ready;
  taskForm.replaceChildren();
  if (ready) {
    show(task, text.ready);
    return;
  }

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
      input.checked = active.pin === index;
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
  const showHint = () => { notice.textContent = text.assistance + ' · ' + (workflow === 'A' ? text.block : text.recoveryHint); };
  if (active.assisted) showHint();
  hint.addEventListener('click', () => {
    active.assisted = true;
    saveSession();
    showHint();
  });
  finish.className = workflow === 'B' ? 'secondary' : '';
  actions.append(finish, hint);
  taskForm.append(actions, notice);
  const number = new Intl.NumberFormat(record.locale).format(record.trials.length + 1);
  show(task, text.task + ' ' + number + ' · ' + text.workflow + ' ' + workflow);
  timer = setInterval(updateClock, 250);
  updateClock();
}

function renderFollowup() {
  const { active, record } = session;
  const text = labels();
  byId('taskStatus').textContent = active.outcome === 'timeout' ? text.timeout : active.pin === null ? text.unresolved : text.sent;
  const values = locales[record.locale].questions.map((_, index) => active.answers['q' + (index + 1)] ?? '');
  const fixed = active.workflow === 'A' ? { q2: { value: 'na', explanation: text.pinNotApplicable } } : {};
  byId('taskQuestions').replaceChildren(...questionFields(locales[record.locale], record.locale, values, fixed));
  byId('save').textContent = record.trials.length === 0 ? text.save : text.done;
  show(followup, text.questionTitle);
}

function renderComplete(note) {
  const text = labels();
  const submitted = session.submitted === true;
  show(complete, text.final);
  byId('completionNote').textContent = note ?? (pilot ? (submitted ? text.receipt : text.failed) : text.finalNote);
  byId('export').hidden = !!pilot;
  byId('restart').hidden = !!pilot && !submitted;
  byId('retry').hidden = !pilot || submitted || busy;
  byId('withdraw').hidden = !pilot || busy;
  byId('withdrawalConfirmation').hidden = true;
  byId('receipt').hidden = !pilot || !session.attempted;
  byId('receiptCode').textContent = pilot ? session.withdrawalCode : '';
}

async function send(path, data) {
  const response = await fetch(path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data), signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error('Unconfirmed operation');
}

async function submitPilot() {
  if (busy) return;
  busy = true;
  session.attempted = true;
  saveSession();
  renderComplete(labels().sending);
  try {
    await send('/api/study/complete', {
      consent: pilot.policyId, consentedAt: session.consentedAt,
      participant: session.record, withdrawalCode: session.withdrawalCode
    });
    session.submitted = true;
    saveSession();
  } catch {
    // Keep the same record and withdrawal code for a safe retry.
  } finally {
    busy = false;
    renderComplete();
  }
}

function endSession(withdrawn = false) {
  clearInterval(timer);
  taskForm.replaceChildren();
  byId('taskQuestions').replaceChildren();
  byId('receiptCode').textContent = '';
  session = undefined;
  saveSession();
  language.disabled = false;
  byId('endedNote').textContent = withdrawn ? labels().withdrawn : labels().declinedNote;
  show(ended, labels().declined);
}

function setupAgain() {
  session = undefined;
  saveSession();
  language.disabled = false;
  show(setup, pilot ? labels().ready : labels().start);
}

function randomCode(bytes) {
  return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
}

setup.addEventListener('submit', event => {
  event.preventDefault();
  session = {
    record: { code: randomCode(6), locale: language.value, order: byId('order').value, status: 'started', trials: [] },
    firstSite: firstSite.value,
    consentedAt: pilot ? Date.now() : undefined,
    withdrawalCode: pilot ? randomCode(16) : undefined
  };
  language.disabled = true;
  beginNextTrial();
});

byId('begin').addEventListener('click', () => {
  if (session?.phase !== 'ready') return;
  session.active.started = Date.now();
  session.phase = 'task';
  saveSession();
  renderTask();
});

taskForm.addEventListener('change', event => {
  if (event.target.name === 'pin') {
    session.active.pin = Number(event.target.value);
    saveSession();
  }
});

taskForm.addEventListener('submit', event => {
  event.preventDefault();
  const selectedPin = new FormData(taskForm).get('pin');
  if (selectedPin !== null) finishTrial(Number(selectedPin));
});

function readAnswers() {
  return Object.fromEntries([...new FormData(followup)].map(([key, value]) => [
    key, value === '' ? null : value === 'na' ? 'na' : Number(value)
  ]));
}

followup.addEventListener('change', () => {
  session.active.answers = readAnswers();
  saveSession();
});

followup.addEventListener('submit', event => {
  event.preventDefault();
  if (session?.phase !== 'followup') return;
  const { workflow, scenario, outcome, seconds, assisted } = session.active;
  session.record.trials.push({ workflow, scenario, outcome, seconds, assisted, answers: readAnswers() });
  if (session.record.trials.length === 1) {
    beginNextTrial();
  } else {
    session.record.status = 'completed';
    session.phase = 'complete';
    saveSession();
    if (pilot) void submitPilot();
    else renderComplete();
  }
});

byId('export').addEventListener('click', () => {
  if (pilot || session?.phase !== 'complete') return;
  const sample = { schemaVersion: 1, dataset: 'synthetic', participants: [session.record] };
  const url = URL.createObjectURL(new Blob([JSON.stringify(sample, null, 2) + '\n'], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'car-care-geo-survey-synthetic.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

byId('decline').addEventListener('click', () => endSession());
byId('discard').addEventListener('click', () => endSession());
byId('restart').addEventListener('click', setupAgain);
byId('newSession').addEventListener('click', setupAgain);
byId('retry').addEventListener('click', submitPilot);
byId('withdraw').addEventListener('click', () => { byId('withdrawalConfirmation').hidden = false; });
byId('keepAnswers').addEventListener('click', () => { byId('withdrawalConfirmation').hidden = true; });
byId('confirmWithdraw').addEventListener('click', async () => {
  if (busy || !pilot) return;
  busy = true;
  renderComplete();
  try {
    await send('/api/study/withdraw', { withdrawalCode: session.withdrawalCode });
    endSession(true);
  } catch {
    renderComplete(labels().withdrawFailed);
  } finally {
    busy = false;
    if (session) byId('withdraw').hidden = false;
  }
});

language.addEventListener('change', localize);
session = restoreSession();
const requested = session?.record.locale ?? new URLSearchParams(location.search).get('lang');
if (Object.hasOwn(studyLocales, requested)) language.value = requested;
localize();
if (session) {
  language.disabled = true;
  if (session.phase === 'complete') renderComplete();
  else if (session.phase === 'followup') renderFollowup();
  else renderTask();
}
