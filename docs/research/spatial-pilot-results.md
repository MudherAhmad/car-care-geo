# Spatial pilot results
Mudher Ahmad — Car Care Geo | AI-assisted working draft

Executed a local equivalent of scripts/research-spatial-benchmark.mjs using Node.js v22.16.0; assertions passed. Twelve authored synthetic fixtures, five positive and seven negative. No network calls.

| Policy | TP | FP | TN | FN | Accuracy | False acceptance among negatives |
|---|---:|---:|---:|---:|---:|---:|
| Confidence only | 4 | 6 | 1 | 1 | 41.67% | 85.71% |
| Strict | 3 | 2 | 5 | 2 | 66.67% | 28.57% |

Strict validation still accepts two deliberately constructed wrong-coordinate cases with matching address components. It rejects one additional positive case with non-building classification. These results are properties of the authored fixture set, not population estimates or measured Geoapify accuracy. The reference coordinate is available only for evaluation. The benchmark does not execute the existing production validation module.

Reproduce: `node scripts/research-spatial-benchmark.mjs`.

Next gate: independently sourced reference locations and actual provider responses; separately evaluate recovery, coordinate validity and human review. No live or human-subject results are claimed.
