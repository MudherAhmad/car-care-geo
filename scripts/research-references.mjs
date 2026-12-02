import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { planTasks } from './research-parity.mjs';

const directory = process.argv[2];
if (!directory) throw new Error('Provide the directory of publisher snapshots');

async function snapshot(name, sha256) {
  const raw = await readFile(join(directory, name + '.geojson'));
  assert.equal(createHash('sha256').update(raw).digest('hex'), sha256.toLowerCase(), name + ' snapshot hash differs');
  const data = JSON.parse(raw);
  assert.equal(data.type, 'FeatureCollection');
  return data.features;
}

function findOne(features, test) {
  const rows = features.filter(test);
  assert.equal(rows.length, 1, 'Expected exactly one source feature');
  assert.equal(rows[0].geometry?.type, 'Point');
  return rows[0];
}

function createRow(dataset, sourceId, feature, address) {
  const [lon, lat] = feature.geometry.coordinates;
  return { id: dataset.country + '-' + sourceId, sourceId, ...dataset, ...address, lat, lon, publicLocation: true };
}

const [old, singapore, casey, capeTown, buenosAires, goteborg] = await Promise.all([
  readFile(new URL('../docs/research/data/public-facilities-v1.json', import.meta.url), 'utf8').then(JSON.parse),
  snapshot('singapore', '3A1DAC23EFDEA44D7A3569ECEC0A2D1659420627B2246DD768FA45567C8D4165'),
  snapshot('casey', 'AFBE315D026C8EE134C451714B2467FCDE96AB2E1DF26EE29C280D6E97477C74'),
  snapshot('cape-town', '442C65B27A8504EAB16AAAEA5B504218AAF404E48066D2378B0CC61B531AAD8D'),
  snapshot('buenos-aires', '2AA5468577A75AF5A0765DE3D7B96EA7F661F868865F46082A84C7B4ADD97B23'),
  snapshot('goteborg', '64CECA7B1A4063BEC21B10F87E720ECE864D4481AAF2526DE512E4B1C75BC083')
]);

const sg = ['kml_1', 'kml_17', 'kml_24'].map(id => {
  const feature = findOne(singapore, row => row.properties.Name === id);
  const attributes = Object.fromEntries([...feature.properties.Description.matchAll(
    /<th[^>]*>\s*([^<]+)\s*<\/th>\s*<td[^>]*>\s*([^<]*)\s*<\/td>/g
  )].map(([, key, value]) => [key.trim(), value.trim()]));
  return createRow({
    country: 'sg', city: 'Singapore',
    source: 'https://data.gov.sg/datasets/d_27b8dae65d9ca1539e14d09578b17cbf/view',
    license: 'https://data.gov.sg/open-data-licence',
    coordinateSemantics: 'National Library Board facility point, CRS84'
  }, id, feature, {
    name: attributes.NAME, houseNumber: attributes.ADDRESSBLOCKHOUSENUMBER,
    street: attributes.ADDRESSSTREETNAME, postcode: attributes.ADDRESSPOSTALCODE,
    venue: 'https://file.go.gov.sg/pp2021-artivity-book.pdf#page=18'
  });
});

const au = [
  ['berwick', 'Berwick Mechanics Institute', 'Berwick', '15', 'High Street', '3806', 'https://berwickmilibrary.org.au/location/'],
  ['bunjil-place', 'Bunjil Place Library', 'Narre Warren', '2', 'Patrick Northeast Drive', '3805', 'https://www.connectedlibraries.org.au/branches/bunjil-place/'],
  ['cranbourne', 'Cranbourne Library', 'Cranbourne', '65', 'Berwick-Cranbourne Road', '3977', 'https://www.connectedlibraries.org.au/branches/cranbourne/']
].map(([id, name, city, houseNumber, street, postcode, venue]) => {
  const feature = findOne(casey, row => row.properties.name === name);
  assert.equal(feature.properties.postcode, postcode);
  return createRow({
    country: 'au', area: 'Casey', city,
    source: 'https://data.casey.vic.gov.au/explore/dataset/libraries-copy/information/',
    license: 'https://data.casey.vic.gov.au/explore/dataset/libraries-copy/information/',
    coordinateSemantics: 'City of Casey library point, placement method unpublished'
  }, id, feature, { name, houseNumber, street, postcode, venue });
});

const zaBase = 'https://citymaps.capetown.gov.za/agsext/rest/services/Hosted/ODP_SPLIT_1/FeatureServer/15';
const zaVenue = 'https://www.capetown.gov.za/local-and-communities/see-all-city-facilities/our-service-facilities/libraries/';
const za = [
  [60, 'Mowbray', '31', 'Main Road', '7700', zaVenue + 'mowbray-public-library/'],
  [66, 'Vredehoek', '14', 'Derry Street', '8001', 'https://www.capetown.gov.za/family-and-home/see-all-city-facilities/our-service-facilities/libraries/vredehoek-satellite-public-library/'],
  [67, 'Observatory', '83', 'Station Road', '7925', 'https://www.capetown.gov.za/see-all-city-facilities/our-service-facilities/libraries/observatory-public-library/']
].map(([id, city, houseNumber, street, postcode, venue]) => {
  const feature = findOne(capeTown, row => row.properties.objectid === id && row.properties.name === city.toUpperCase());
  return createRow({
    country: 'za', area: 'Cape Town', city, source: zaBase,
    license: 'https://web1.capetown.gov.za/web1/orp/Base/OpenUserGuidelinesDocument?docTypeId=2',
    coordinateSemantics: 'City library point, service reprojected to WGS 84'
  }, String(id), feature, { name: city + ' Public Library', houseNumber, street, postcode, venue });
});

const ar = [
  [192, 'Alfonsina Storni', '1538', 'República Bolivariana de Venezuela'],
  [194, 'Álvaro Yunque', '5210', 'Avenida Soldado de la Frontera'],
  [199, 'Antonio Devoto', '4025', 'Bahía Blanca']
].map(([id, name, houseNumber, street]) => {
  const feature = findOne(buenosAires, row => row.properties.id === id && row.properties.tipo === 'Biblioteca Publica');
  return createRow({
    country: 'ar', city: 'Buenos Aires',
    source: 'https://data.buenosaires.gob.ar/es/dataset/bibliotecas',
    license: 'https://creativecommons.org/licenses/by/2.5/ar/',
    coordinateSemantics: 'Municipal library point, placement method unpublished'
  }, String(id), feature, {
    name, houseNumber, street, postcode: null, venue: 'https://buenosaires.gob.ar/cultura/red-de-bibliotecas-de-la-ciudad'
  });
});

const se = [
  ['adresser.51600197', 'Stadsbiblioteket på Götaplatsen', 'https://goteborg.se/stadsbiblioteket'],
  ['adresser.51619810', 'Kortedala bibliotek', 'https://goteborg.se/wps/portal/enhetssida/kortedala-bibliotek']
].map(([id, name, venue]) => {
  const feature = findOne(goteborg, row => row.id === id);
  return createRow({
    country: 'se', city: 'Göteborg',
    source: 'https://catalog.goteborg.se/store/6/resource/6492',
    license: 'https://creativecommons.org/publicdomain/zero/1.0/',
    coordinateSemantics: 'Official municipal street-address point in WGS 84'
  }, id, feature, { name, venue, houseNumber: feature.properties.nr_littera, street: feature.properties.gatunamn, postcode: null });
});

const rows = [...old, ...sg, ...au, ...za, ...ar, ...se];
planTasks(rows);
console.log(JSON.stringify(rows, null, 2));
