import { categories, evaluatePolicies } from './policies.mjs';
import { locales } from './locales.mjs';

const element = id => document.getElementById(id);
const language = element('lang');
const threshold = element('threshold');
const dataset = element('dataset');
const questions = element('questions');
const referenceArea = element('referenceArea');
const researchDocs = 'https://github.com/MudherAhmad/car-care-geo/blob/research/geo-intelligence-v2/docs/research/';
let facilities;
let referenceStatus = 'loading';

function node(tag, value) {
  const item = document.createElement(tag);
  if (value !== undefined) item.textContent = value;
  return item;
}

function renderSurvey(text, format) {
  const previous = [...questions.querySelectorAll('select')].map(select => select.value);
  questions.replaceChildren(...text.questions.map((question, index) => {
    const wrapper = node('label');
    wrapper.className = 'question';
    wrapper.append(node('span', question));
    const select = node('select');
    select.append(new Option(text.choose, ''));
    text.scale.forEach((label, i) => select.append(new Option(
      i === 5 ? label : format.format(i + 1) + ' · ' + label, i === 5 ? 'na' : String(i + 1)
    )));
    select.value = previous[index] ?? '';
    wrapper.append(select);
    return wrapper;
  }));
}

function readAnalysis() {
  return evaluatePolicies(dataset.value, Number(threshold.value) / 100);
}

function renderResults() {
  const text = locales[language.value];
  const format = new Intl.NumberFormat(language.value);
  const percent = new Intl.NumberFormat(language.value, { style: 'percent', maximumFractionDigits: 1 });
  const result = readAnalysis();
  element('pct').value = percent.format(result.threshold);
  element('limitation').textContent = text.evidence[result.dataset];
  element('results').replaceChildren(...result.results.map((row, i) => {
    const tr = node('tr');
    const heading = node('th', text.policies[i]);
    heading.scope = 'row';
    tr.append(heading, ...categories.map(key => node('td', format.format(row[key]))),
      node('td', percent.format(row.accuracy)),
      node('td', row.falseAcceptanceRate === null ? '—' : percent.format(row.falseAcceptanceRate)));
    return tr;
  }));
  element('chart').replaceChildren(...result.results.map((row, i) => {
    const group = node('div');
    const label = node('div', text.policies[i]);
    label.className = 'bar-label';
    const bar = node('div');
    bar.className = 'bar';
    for (const key of categories) {
      if (!row[key]) continue;
      const segment = node('span', format.format(row[key]));
      segment.classList.add('segment', key);
      segment.style.flexGrow = row[key];
      segment.style.flexBasis = '0';
      segment.title = text.labels[key.toLowerCase()] + ' · ' + format.format(row[key]);
      bar.append(segment);
    }
    group.append(label, bar);
    return group;
  }));
}

function renderFacilities() {
  if (!facilities) return;
  element('facilities').replaceChildren(...facilities.get(referenceArea.value).map(facility => {
    const item = node('li');
    const venue = node('a', facility.name);
    venue.href = facility.venue;
    venue.dir = 'auto';
    const address = node('small', [facility.houseNumber, facility.street, facility.city, facility.postcode].filter(Boolean).join(' · '));
    address.dir = 'auto';
    item.append(venue, address);
    return item;
  }));
}

function renderCoverage() {
  const lang = language.value;
  const text = locales[lang];
  const coverage = element('referenceCoverage');
  if (!facilities) {
    coverage.textContent = referenceStatus === 'loading' ? text.referenceLoading : text.referenceUnavailable;
    return;
  }
  const region = new Intl.DisplayNames([lang], { type: 'region' });
  const format = new Intl.NumberFormat(lang);
  const previous = referenceArea.value;
  const entries = Array.from(facilities, ([key, rows]) => {
    const country = rows[0].country;
    const area = text.areas[country] ?? rows[0].area ?? rows[0].city;
    const label = area + ' · ' + region.of(country.toUpperCase());
    const item = node('div');
    item.append(node('strong', format.format(rows.length)), node('span', label));
    return { key, item, label };
  });
  coverage.replaceChildren(...entries.map(entry => entry.item));
  referenceArea.replaceChildren(...entries.map(entry => new Option(entry.label, entry.key)));
  if (facilities.has(previous)) referenceArea.value = previous;
  element('referenceDetails').hidden = false;
  renderFacilities();
}

function changeLanguage() {
  const lang = language.value;
  const text = locales[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'Car Care Geo | ' + text.labels.title;
  for (const [id, label] of Object.entries(text.labels)) element(id).textContent = label;
  element('paperLink').href = researchDocs + (lang === 'en' ? 'working-paper.md' : 'working-paper.' + lang + '.md');
  element('overviewLink').href = researchDocs + 'overview.' + lang + '.md';
  renderSurvey(text, new Intl.NumberFormat(lang));
  renderResults();
  renderCoverage();
}

language.addEventListener('change', changeLanguage);
threshold.addEventListener('input', renderResults);
dataset.addEventListener('change', renderResults);
referenceArea.addEventListener('change', renderFacilities);
element('survey').addEventListener('submit', event => event.preventDefault());
element('download').addEventListener('click', () => {
  const result = readAnalysis();
  const blob = new Blob([JSON.stringify(result, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = node('a');
  link.href = url;
  link.download = 'synthetic-' + result.dataset + '-results.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
const requestedLanguage = new URLSearchParams(location.search).get('lang');
if (Object.hasOwn(locales, requestedLanguage)) language.value = requestedLanguage;
changeLanguage();

try {
  const response = await fetch('./public-facilities-v2.json');
  if (!response.ok) throw new Error('Reference manifest unavailable');
  const rows = await response.json();
  if (!Array.isArray(rows) || !rows.length) throw new Error('Reference manifest empty');
  const grouped = new Map();
  for (const row of rows) {
    const key = row.country + ':' + (row.area ?? row.city);
    const area = grouped.get(key) ?? [];
    area.push(row);
    grouped.set(key, area);
  }
  facilities = grouped;
  renderCoverage();
} catch {
  referenceStatus = 'unavailable';
  renderCoverage();
}
