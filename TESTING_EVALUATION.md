# Testing, Coverage and Gas Evaluation

**Student:** Joud Hamed Alharbi
**Student ID:** 4456647

## 1. Integration Testing

Three additional integration tests were added:

- Negative test: Preserving product state after unauthorized cancellation.
- Positive test: Isolating theft status between different products.
- Edge case: Preserving product state after repeated theft reporting.

All three integration tests passed successfully.

## 2. Test Results and Coverage

| Metric | Before | After |
|---|---:|---:|
| Passing tests | 44 | 47 |
| Failed tests | 0 | 0 |
| Statement coverage | 100% | 100% |
| Branch coverage | 86.59% | 89.02% |
| Function coverage | 100% | 100% |
| Line coverage | 98.73% | 98.73% |

Branch coverage increased by 2.43 percentage points.
Line coverage exceeded the required 85% threshold.

## 3. Gas Optimization Comparison

The existing gas-before.txt and gas-after.txt reports
were compared using the same 40 tests and compiler settings.

Solidity: 0.8.24
Optimizer: Enabled
Optimizer runs: 200

| Function | Before | After | Reduction |
|---|---:|---:|---:|
| acceptTransfer | 50850 | 37539 | 26.18% |
| addParticipant | 51341 | 51356 | -0.03% |
| cancelTransfer | 30214 | 28220 | 6.60% |
| recoverProduct | 29703 | 32915 | -10.81% |
| registerProduct | 142402 | 118327 | 16.91% |
| removeParticipant | 29349 | 29362 | -0.04% |
| reportStolen | 49817 | 33178 | 33.40% |
| requestTransfer | 58192 | 56226 | 3.38% |
| Deployment | 1372028 | 1244119 | 9.32% |

Negative reductions indicate increased gas consumption.

## 4. Current Gas Measurement

The expanded test suite was executed with gas reporting
enabled. All 47 tests passed successfully.

| Function | Average Gas |
|---|---:|
| acceptTransfer | 37467 |
| addParticipant | 51356 |
| cancelTransfer | 28220 |
| recoverProduct | 32915 |
| registerProduct | 118327 |
| removeParticipant | 29362 |
| reportStolen | 33154 |
| requestTransfer | 56200 |
| Deployment | 1244119 |

## 5. Conclusion

The additional integration tests improved branch coverage
and verified product state integrity. The gas comparison
showed reductions in several important operations.

These results were recorded before merging all remaining
team contributions. Final measurements should be repeated
after integration.
