export const categories = ['TP', 'FP', 'TN', 'FN'];
const confidences = [0, .19, .2, .7, .95, 1];
const truthTable = [true, false].flatMap(match => [true, false].flatMap(building =>
  confidences.map(confidence => ({ match, building, confidence, valid: true, reference: match && building }))
));
const coordinateFixtures = [
  [true, true, .99, true, true], [true, true, .98, true, true],
  [true, true, .99, true, false], [false, true, .99, true, false],
  [false, false, .98, true, false], [true, true, .7, true, true],
  [true, true, .99, false, false], [false, true, .96, true, false],
  [true, true, .95, true, true], [true, true, 1, true, false],
  [true, false, .97, true, true], [false, true, .2, true, false]
].map(([match, building, confidence, valid, reference]) => ({ match, building, confidence, valid, reference }));

export function evaluatePolicies(dataset, threshold) {
  const cases = dataset === 'truth' ? truthTable : coordinateFixtures;
  const results = ['confidence-only', 'strict'].map(policy => {
    const counts = { TP: 0, FP: 0, TN: 0, FN: 0 };
    for (const row of cases) {
      const accepted = row.confidence >= threshold &&
        (policy === 'confidence-only' || (row.match && row.building && row.valid));
      const outcome = accepted ? (row.reference ? 'TP' : 'FP') : (row.reference ? 'FN' : 'TN');
      counts[outcome]++;
    }
    const negative = counts.FP + counts.TN;
    return {
      policy, ...counts,
      accuracy: (counts.TP + counts.TN) / cases.length,
      falseAcceptanceRate: negative ? counts.FP / negative : null
    };
  });
  return { mode: 'synthetic', dataset, threshold, cases: cases.length, results };
}
