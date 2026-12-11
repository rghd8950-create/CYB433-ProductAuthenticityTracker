# Product Authenticity Tracker

## Course Information

- University: Taibah University
- College: College of Computer Science and Engineering
- Department: Cybersecurity
- Course: CYB433 - Blockchain Technologies
- Instructor: Dr. Faisal Albalwy
- Group: 4
- Section: F2

## Project Overview

Product Authenticity Tracker is a blockchain-based smart contract designed to track luxury products throughout the supply chain, from manufacturers to customers.

The system prevents duplicate serial registration, tracks product custody, supports public verification, and manages stolen products.

## Team Members and Task Distribution

| No. | Student Name | Student ID | Assigned Responsibility |
|---|---|---|---|
| 1 | Raghad Musallam Alharbi | 4456787 | Product Registration and Data Structure |
| 2 | Shahad Osama Alqaidi | 4451557 | Access Control and Security Rules |
| 3 | Haneen Atiyah Alharbi | 4453297 | Custody Acceptance and Lifecycle |
| 4 | Shouq Faiz Aljuhani | 4453834 | Custody Transfer Requests |
| 5 | Amal Saad Alassaf | 4451352 | Product Verification and Theft Management |
| 6 | Joud Hamed Alharbi | 4456647 | Testing, Coverage and Gas Measurement |
| 7 | Rawan Lafi Aljuhani | 4451204 | Security Audit and Code Optimization |
| 8 | Bushra Abdulaziz Almutairfi | 4450234 | Deployment and On-Chain Verification |

## Detailed Responsibilities

### 1. Raghad Musallam Alharbi

Product Registration and Data Structure

- Product struct and mapping.
- registerProduct function.
- Serial hash and metadata hash.
- Input validation and duplicate registration prevention.
- Product registration unit tests.

### 2. Shahad Osama Alqaidi

Access Control and Security Rules

- Role definitions and permissions.
- Custom modifiers.
- addParticipant function.
- removeParticipant function.
- Access control and unauthorized access tests.

### 3. Haneen Atiyah Alharbi

Custody Acceptance and Lifecycle

- Product lifecycle enum.
- validTransfer function.
- acceptTransfer function.
- Supply chain stage transitions.
- Custody acceptance and lifecycle tests.

### 4. Shouq Faiz Aljuhani

Custody Transfer Requests

- requestTransfer function.
- cancelTransfer function.
- Pending custodian management.
- Transfer request validation.
- Transfer request and cancellation tests.

### 5. Amal Saad Alassaf

Product Verification and Theft Management

- verifyProduct function.
- getProduct function.
- reportStolen function.
- recoverProduct function.
- Verification, theft and recovery tests.

### 6. Joud Hamed Alharbi

Testing, Coverage and Gas Measurement

- Integration and review of unit tests.
- Positive, negative and edge-case testing.
- Code coverage measurement.
- Baseline and optimized gas measurement.
- Comparison of gas consumption before and after optimization.

### 7. Rawan Lafi Aljuhani

Security Audit and Code Optimization

- Initial Slither security audit.
- Analysis of security findings.
- Security improvements.
- Storage packing and gas optimization.
- Final Slither audit and justification of remaining findings.

### 8. Bushra Abdulaziz Almutairfi

Deployment and On-Chain Verification

- Hardhat network configuration.
- Environment variable configuration.
- Deployment script.
- Ethereum Sepolia deployment.
- Etherscan source code verification.
- On-chain transaction execution and verification.

## Shared Responsibilities

All eight team members share equal responsibility for preparing, reviewing, and completing the final project deliverables.

The following responsibilities are shared by all team members:

- Preparing and reviewing the final PDF report.
- Preparing and maintaining the README documentation.
- Creating architecture diagrams and required tables.
- Collecting and organizing implementation evidence.
- Organizing and reviewing the GitHub repository.
- Reviewing source code, tests, audit reports and gas reports.
- Preparing the final links file.
- Preparing the final ZIP submission.
- Checking compliance with all project requirements.
- Preparing for the final viva.

All final project files are a collective responsibility and are not assigned exclusively to any individual team member.

## Team Workflow

- Each member is responsible for implementing, testing and reviewing her assigned tasks.
- Each member contributes her actual work through her own GitHub account.
- Team members collaborate to integrate all project components.
- All changes are reviewed before integration into the main branch.
- All team members participate in preparing and reviewing the final deliverables.
- All team members are responsible for understanding the complete project.

## Main Features

- Role-based access control.
- Product registration using hashed identifiers.
- Duplicate serial registration prevention.
- Two-step custody transfer.
- Supply chain lifecycle tracking.
- Public product verification.
- Stolen product reporting and recovery.
- Event logging for state changes.

## System Roles

- Administrator: Manages authorized participants and recovers stolen products.
- Manufacturer: Registers products and initiates custody transfers.
- Distributor: Accepts products and transfers them to retailers.
- Retailer: Accepts products and transfers them to customers.
- Customer: Accepts products and can report theft as the current custodian.
- Public: Can verify registered products and view their information.

## Product Lifecycle

Manufactured -> Distributed -> AtRetailer -> Sold

Custody transfers require a request from the current custodian and acceptance from the intended recipient.

A stolen product cannot be transferred until it is recovered by the administrator.

## Technologies

- Solidity 0.8.24
- Hardhat
- OpenZeppelin AccessControl
- JavaScript
- Mocha and Chai
- Solidity Coverage
- Slither
- Hardhat Gas Reporter
- Ethereum Sepolia Testnet
- MetaMask
- Etherscan
- Git and GitHub

## Project Structure

- contracts/ - Smart contract source code.
- test/ - Smart contract unit tests.
- scripts/ - Deployment script.
- audit/ - Initial and final security audit reports.
- gas/ - Gas measurement reports and baseline contract.
- hardhat.config.js - Hardhat configuration.
- package.json - Project dependencies and commands.
- package-lock.json - Dependency version information.
- .env.example - Environment variable template.
- .gitignore - Excluded files.
- README.md - Project documentation.

## Installation

Install the required dependencies:

```bash
npm install
```

## Compilation

Compile the smart contract:

```bash
npx hardhat compile
```

## Testing

Run the unit tests:

```bash
npm test
```

Latest local result:

- 40 passing unit tests.

The tests cover product registration, access control, custody transfers, lifecycle transitions, theft reporting, recovery and product verification.

## Code Coverage

Run the coverage analysis:

```bash
npm run coverage
```

Latest local coverage results:

| Metric | Coverage |
|---|---|
| Statements | 100% |
| Branches | 86.59% |
| Functions | 100% |
| Lines | 98.73% |

The achieved line coverage exceeds the required minimum of 85%.

## Security Audit

Install Slither:

```bash
pip install slither-analyzer
```

Run the security audit:

```bash
slither .
```

### Audit Results

| Audit Stage | Findings |
|---|---|
| Initial Audit | 7 |
| Final Audit | 3 |

No High or Medium severity findings were reported in the final audit.

The remaining findings are documented and require justification in the final project report.

Audit files:

- audit/slither-initial.txt
- audit/slither-final.txt

## Gas Optimization

Gas consumption was measured before and after code optimization.

Storage packing was used to reduce storage requirements and improve gas efficiency.

Run gas measurement using PowerShell:

```powershell
$env:REPORT_GAS="true"
npx hardhat test
```

### Gas Comparison

| Function | Before | After |
|---|---:|---:|
| addParticipant | 51341 | 51356 |
| removeParticipant | 29349 | 29362 |
| registerProduct | 142402 | 118327 |
| requestTransfer | 58192 | 56226 |
| acceptTransfer | 50850 | 37539 |
| cancelTransfer | 30214 | 28220 |
| reportStolen | 49817 | 33178 |
| recoverProduct | 29703 | 32915 |
| Contract Deployment | 1372028 | 1244119 |

Most measured operations showed reduced gas consumption after optimization. Some operations showed increased gas consumption.

Gas measurement files:

- gas/gas-before.txt
- gas/gas-after.txt
- gas/ProductAuthenticityTracker-before.sol

## Environment Configuration

Create a local .env file using .env.example as a template.

Required environment variables:

- SEPOLIA_RPC_URL
- PRIVATE_KEY
- ETHERSCAN_API_KEY

The .env file must remain excluded from GitHub.

Never commit private keys, wallet recovery phrases or API credentials.

## Deployment

Deploy the smart contract:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Network: Ethereum Sepolia Testnet

Contract Address:

0x158D0770eb31007f554fA8690C643CA7aA080888

## Contract Verification

The deployed smart contract source code is verified on Etherscan.

Verification command:

```bash
npx hardhat verify --network sepolia 0x158D0770eb31007f554fA8690C643CA7aA080888
```

Verified Contract:

https://sepolia.etherscan.io/address/0x158D0770eb31007f554fA8690C643CA7aA080888#code

## On-Chain Transactions

Three successful state-changing transactions were executed on the deployed smart contract.

### Transaction 1: Add Participant

Function: addParticipant

https://sepolia.etherscan.io/tx/0xe8dc254294291604793941c7192229317c74833bbf72210e3d2740daf9444a55

### Transaction 2: Register Product

Function: registerProduct

https://sepolia.etherscan.io/tx/0x7d8e7a948d9889ac1fa36d93bcc55253e29a56ef05d33bea919767def771a2f0

### Transaction 3: Report Stolen Product

Function: reportStolen

https://sepolia.etherscan.io/tx/0x150679b57b693a08ed1cdd93ad4351f3604619b1dfe7210148edbbc3115ee11f

## Privacy and Data Storage

The smart contract stores hashed product identifiers and metadata hashes instead of storing detailed product information directly on the blockchain.

Detailed product information can be maintained off-chain.

Blockchain addresses and transaction records remain publicly visible.

## Limitations

- Blockchain cannot independently guarantee physical product authenticity.
- Physical serial labels may still be cloned.
- Custody transfers depend on the participation of authorized users.
- Blockchain transactions require gas fees.
- Public blockchain storage has privacy and scalability limitations.

Additional physical authentication mechanisms, such as tamper-evident labels, may help strengthen the connection between physical products and blockchain records.

## Academic Purpose

This project was developed for educational purposes as part of the CYB433 Blockchain Technologies course at Taibah University.

AI-assisted tools were used for learning, debugging and development support. Team members are responsible for reviewing, understanding and validating their contributions.