# Final Gas Evaluation

## 1. Compiler Configuration

- Solidity Version: 0.8.24
- Optimizer: Enabled
- Optimizer Runs: 200
- Block Gas Limit: 60,000,000

## 2. Final Gas Measurements

| Function | Min Gas | Max Gas | Average Gas | Calls |
|---|---:|---:|---:|---:|
| acceptTransfer | 35,890 | 38,064 | 37,467 | 17 |
| addParticipant | 51,314 | 51,408 | 51,356 | 159 |
| cancelTransfer | - | - | 28,220 | 3 |
| recoverProduct | - | - | 32,915 | 4 |
| registerProduct | - | - | 118,327 | 37 |
| removeParticipant | 29,350 | 29,385 | 29,359 | 4 |
| reportStolen | 32,651 | 33,266 | 33,154 | 11 |
| requestTransfer | 54,444 | 56,618 | 56,226 | 26 |

## 3. Contract Deployment

| Metric | Result |
|---|---:|
| Deployment Gas | 1,244,119 |
| Block Gas Limit Usage | 2.1% |

## 4. Final Testing Results

| Metric | Result |
|---|---:|
| Passed Tests | 53 |
| Failed Tests | 0 |
| Statement Coverage | 100% |
| Branch Coverage | 92.68% |
| Function Coverage | 100% |
| Line Coverage | 100% |

## 5. Conclusion

All 53 tests passed successfully after team integration.
The contract achieved full line, statement, and function coverage.
The final gas measurements were recorded using Hardhat Gas Reporter.

The original gas output is available in `gas-final.txt`.
The before-and-after optimization measurements are preserved in
`gas-before.txt` and `gas-after.txt`.

Note: A dash indicates that the gas reporter did not display
a separate minimum or maximum value.