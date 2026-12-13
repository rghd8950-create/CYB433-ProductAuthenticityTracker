# Product Authenticity Tracker

A blockchain-based smart contract for tracking luxury product authenticity and custody throughout the supply chain using Ethereum.

## Project Status

| Metric | Final Result |
|---|---|
| Network | Ethereum Sepolia |
| Tests | 53/53 Passed |
| Statement Coverage | 100% |
| Branch Coverage | 92.68% |
| Function Coverage | 100% |
| Line Coverage | 100% |
| Slither High Findings | 0 |
| Slither Medium Findings | 0 |
| Source Code Verification | Exact Match |
| Runtime Bytecode Match | Passed |
| GitHub Contributors | 8 |
| Fresh Clone Test | Passed |

- [Public GitHub Repository](https://github.com/rghd8950-create/CYB433-ProductAuthenticityTracker)
- [Verified Sepolia Contract](https://sepolia.etherscan.io/address/0x158D0770eb31007f554fA8690C643CA7aA080888#code)

## Course Information

- University: Taibah University
- College: College of Computer Science and Engineering
- Department: Cybersecurity
- Course: CYB433 - Blockchain Technology
- Instructor: Dr. Faisal Albalwy
- Project Topic: Product Authenticity Tracker
- Group: 4
- Section: F2

## Table of Contents

- [Project Overview](#project-overview)
- [Team Members and Task Distribution](#team-members-and-task-distribution)
- [Detailed Responsibilities](#detailed-responsibilities)
- [Shared Responsibilities](#shared-responsibilities)
- [Team Workflow](#team-workflow)
- [Main Features](#main-features)
- [System Architecture](#system-architecture)
- [System Roles](#system-roles)
- [Access Control Matrix](#access-control-matrix)
- [Product Lifecycle](#product-lifecycle)
- [Data Model](#data-model)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Compilation](#compilation)
- [Testing](#testing)
- [Code Coverage](#code-coverage)
- [Security Audit](#security-audit)
- [Dependency Security](#dependency-security)
- [Gas Optimization](#gas-optimization)
- [Environment Configuration](#environment-configuration)
- [Deployment](#deployment)
- [Contract Verification](#contract-verification)
- [On-Chain Transactions](#on-chain-transactions)
- [Final Project Validation](#final-project-validation)
- [Privacy and Data Storage](#privacy-and-data-storage)
- [Blockchain vs Centralized Database](#blockchain-vs-centralized-database)
- [Limitations](#limitations)
- [Academic Purpose and AI Declaration](#academic-purpose-and-ai-declaration)

## Project Overview

Product Authenticity Tracker is a blockchain-based smart contract designed to track luxury products throughout the supply chain, from manufacturers to customers.

The system prevents duplicate serial registration, tracks product custody, supports public verification, and manages stolen products.

Blockchain provides a transparent and tamper-resistant record of registered products and custody transactions.

### Project Objectives

- Improve supply chain transparency.
- Prevent duplicate product registration.
- Track product custody and lifecycle stages.
- Restrict sensitive operations to authorized participants.
- Support public verification of registered products.
- Manage stolen products and recovery.
- Evaluate smart contract security and gas efficiency.

## Team Members and Task Distribution

| No. | Student Name | Student ID | GitHub Username | Assigned Responsibility |
|---|---|---|---|---|
| 1 | Raghad Musallam Alharbi | 4456787 | [rghd8950-create](https://github.com/rghd8950-create) | Product Registration and Data Structure |
| 2 | Shahad Osama Alqaidi | 4451557 | [CYB44SH](https://github.com/CYB44SH) | Access Control and Security Rules |
| 3 | Haneen Atiyah Alharbi | 4453297 | [QuantumDevPro](https://github.com/QuantumDevPro) | Custody Acceptance and Lifecycle |
| 4 | Shouq Faiz Aljuhani | 4453834 | [shouqc0ded](https://github.com/shouqc0ded) | Custody Transfer Requests |
| 5 | Amal Saad Alassaf | 4451352 | [Amal-Alassaf](https://github.com/Amal-Alassaf) | Product Verification and Theft Management |
| 6 | Joud Hamed Alharbi | 4456647 | [Joudha](https://github.com/Joudha) | Testing, Coverage and Gas Measurement |
| 7 | Rawan Lafi Aljuhani | 4451204 | [rwnalgohani-ai](https://github.com/rwnalgohani-ai) | Security Audit and Code Optimization |
| 8 | Bushra Abdulaziz Almutairfi | 4450234 | [bu-h20](https://github.com/bu-h20) | Deployment and On-Chain Verification |

**Repository Owner:** Raghad Musallam Alharbi.

All eight team members have recorded contributions in the GitHub repository.

[View GitHub Contributors](https://github.com/rghd8950-create/CYB433-ProductAuthenticityTracker/graphs/contributors)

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

All eight team members share responsibility for preparing, reviewing and completing the final project deliverables.

Shared responsibilities include:

- Preparing and reviewing the final PDF report.
- Preparing and maintaining README documentation.
- Creating architecture diagrams and required tables.
- Collecting and organizing implementation evidence.
- Organizing and reviewing the GitHub repository.
- Reviewing source code, tests, audit reports and gas reports.
- Preparing the final links file.
- Preparing the final ZIP submission.
- Checking compliance with project requirements.
- Preparing for the final viva.

All final project files are a collective responsibility and are not assigned exclusively to any individual team member.

## Team Workflow

- Each member is responsible for implementing, testing and reviewing her assigned tasks.
- Each member contributes her actual work through her own GitHub account.
- Team members collaborate to integrate all project components.
- Changes are integrated through pull requests.
- The main branch is protected by a pull request requirement.
- All team members participate in preparing and reviewing the final deliverables.
- All team members are responsible for understanding the complete project.

## Main Features

- Role-based access control.
- Product registration using hashed identifiers.
- Duplicate serial registration prevention.
- Input validation and custom errors.
- Two-step custody transfer.
- Supply chain lifecycle tracking.
- Public product verification.
- Stolen product reporting and recovery.
- Prevention of further transfers after sale.
- Event logging for state changes.

## System Architecture

```mermaid
flowchart TD
    A[Administrator] --> SC[ProductAuthenticityTracker]
    M[Manufacturer] --> SC
    D[Distributor] --> SC
    R[Retailer] --> SC
    C[Customer] --> SC
    P[Public User] --> SC
    SC --> B[(Ethereum Sepolia)]
    SC --> E[Blockchain Events]
    O[Off-chain Product Information] -. Metadata Hash .-> SC
```

The smart contract manages product records, access permissions, custody transfers, lifecycle stages and theft status.

Detailed product information can be maintained off-chain, while hashes and custody records are stored on-chain.

## System Roles

| Role | Description |
|---|---|
| Administrator | Manages authorized participants and recovers stolen products. |
| Manufacturer | Registers products and initiates custody transfers. |
| Distributor | Accepts products and transfers them to retailers. |
| Retailer | Accepts products and transfers them to customers. |
| Customer | Accepts products and can report theft as the current custodian. |
| Public | Verifies registered products and reads product information. |

## Access Control Matrix

| Operation | Authorized Actor |
|---|---|
| addParticipant | Administrator |
| removeParticipant | Administrator |
| registerProduct | Authorized manufacturer |
| requestTransfer | Current custodian, subject to role and lifecycle rules |
| acceptTransfer | Intended recipient, subject to role and lifecycle rules |
| cancelTransfer | Current custodian |
| reportStolen | Current custodian |
| recoverProduct | Administrator |
| verifyProduct | Public |
| getProduct | Public |

Unauthorized operations are rejected by the smart contract.

## Product Lifecycle

```mermaid
flowchart LR
    A[Manufactured] --> B[Distributed]
    B --> C[AtRetailer]
    C --> D[Sold]
```

Custody transfers require two steps:

1. The current custodian requests a transfer.
2. The intended recipient accepts the transfer.

The product lifecycle stage changes only after successful acceptance.

A stolen product cannot be transferred until it is recovered by the administrator. Recovery preserves the existing lifecycle stage.

Further custody transfers are prohibited after the product reaches the Sold stage.

## Data Model

Product records are stored in a Solidity struct within a mapping indexed by the serial hash.

| Field | Purpose |
|---|---|
| serialHash | Unique hashed product identifier |
| metadataHash | Hash representing detailed product information |
| manufacturer | Original manufacturer address |
| currentCustodian | Current product custodian address |
| pendingCustodian | Intended recipient of a pending transfer |
| registeredAt | Product registration timestamp |
| stage | Current supply chain lifecycle stage |
| stolen | Indicates whether the product is reported stolen |

Using a mapping allows direct access to product records through their unique serial hashes.

Hashed identifiers reduce the need to store detailed product information on-chain.

## Technologies

| Technology | Purpose |
|---|---|
| Solidity 0.8.24 | Smart contract development |
| Hardhat | Compilation, testing and deployment |
| OpenZeppelin AccessControl | Role-based access control |
| JavaScript | Testing and deployment scripts |
| Mocha and Chai | Automated testing |
| Solidity Coverage | Code coverage analysis |
| Slither | Static security analysis |
| Hardhat Gas Reporter | Gas consumption measurement |
| Ethereum Sepolia | Blockchain test network |
| MetaMask | Wallet and transaction interaction |
| Etherscan | Contract and transaction verification |
| Git and GitHub | Version control and collaboration |

### Development Environment

| Component | Version |
|---|---|
| Node.js | 24.15.0 |
| npm | 11.12.1 |
| Hardhat | 2.30.0 |
| Solidity | 0.8.24 |
| OpenZeppelin Contracts | 5.0.2 |
| Slither | 0.11.6 |
| Optimizer | Enabled, 200 runs |
| EVM Target | Paris |

## Project Structure

| Path | Description |
|---|---|
| contracts/ | Smart contract source code |
| test/ | Unit and integration tests |
| scripts/ | Deployment scripts |
| audit/ | Security audit reports and analysis |
| gas/ | Baseline, optimized and final gas reports |
| hardhat.config.js | Hardhat configuration |
| package.json | Project dependencies and commands |
| package-lock.json | Locked dependency versions |
| .env.example | Environment variable template |
| .gitignore | Excluded files |
| README.md | Project documentation |

## Installation

### Prerequisites

- Node.js and npm.
- Git.
- Python and Slither for security analysis.
- MetaMask or another compatible wallet for testnet interaction.
- Sepolia test ETH for deployment and write transactions.

Clone the public repository:

```bash
git clone https://github.com/rghd8950-create/CYB433-ProductAuthenticityTracker.git
cd CYB433-ProductAuthenticityTracker
```

Install the required dependencies:

```bash
npm install
```

Local compilation and testing do not require private keys or Sepolia credentials.

## Compilation

Compile the smart contract:

```bash
npx hardhat compile
```

Final compilation completed successfully for 6 Solidity files.

## Testing

Run all automated tests:

```bash
npm test
```

Final integrated result:

```text
53 passing (2s)
```

| Metric | Result |
|---|---|
| Total Tests | 53 |
| Passed | 53 |
| Failed | 0 |
| Success Rate | 100% |

The tests cover:

- Product registration.
- Duplicate serial prevention.
- Invalid input rejection.
- Role assignment and removal.
- Unauthorized access.
- Custody transfer requests.
- Custody acceptance and cancellation.
- Lifecycle transitions.
- Theft reporting.
- Product recovery.
- Public verification.
- Positive, negative and edge-case scenarios.

The final test suite exceeds the required minimum of 15 distinct tests.

## Code Coverage

Run the coverage analysis:

```bash
npm run coverage
```

Final integrated coverage results:

| Metric | Coverage |
|---|---:|
| Statements | 100% |
| Branches | 92.68% |
| Functions | 100% |
| Lines | 100% |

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
|---|---:|
| Initial Audit | 7 |
| Final Audit | 3 |
| Final Validation | 3 |

The final validation analyzed 6 contracts using 102 detectors.

No High or Medium severity findings were reported by Slither in the final audit.

### Remaining Security Findings

| Detector | Severity | Justification |
|---|---|---|
| timestamp | Low | The flagged comparison checks pendingCustodian against the zero address rather than directly comparing timestamps. It is considered a likely false positive. |
| solc-version | Low | OpenZeppelin dependencies declare a Solidity version range beginning at 0.8.20. The actual project compiler is pinned to 0.8.24. |
| pragma | Informational | The project and OpenZeppelin dependencies use different but compatible Solidity version ranges. |

The remaining findings are documented for transparency.

Static analysis results do not guarantee that a smart contract is free from all vulnerabilities.

### Security Audit Files

- [Initial Slither Audit](audit/slither-initial.txt)
- [Final Slither Audit](audit/slither-final.txt)
- [Security Analysis](audit/SecurityAnalysis.md)

## Dependency Security

The final fresh installation reported 50 npm dependency vulnerabilities.

| Severity | Findings |
|---|---:|
| Low | 22 |
| Moderate | 16 |
| High | 12 |
| Total | 50 |

These findings relate to npm dependencies and are separate from the Slither smart contract audit.

They require separate security review and are not claimed to be resolved.

The project compiled successfully and all 53 tests passed. Forced dependency upgrades were avoided to preserve compatibility with the tested development environment.

## Gas Optimization

Gas consumption was measured before and after code optimization.

Optimization techniques included:

- Storage packing.
- Reordering struct fields.
- Using a smaller integer type for the registration timestamp.
- Using custom errors.
- Enabling the Solidity optimizer with 200 runs.

Run gas measurement using PowerShell:

```powershell
$env:REPORT_GAS="true"
npx hardhat test
```

### Before and After Gas Comparison

The following measurements were collected using the same 40-test workload.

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

### Final Integrated Gas Results

The following results were collected after integrating all 53 tests.

| Function | Final Average Gas |
|---|---:|
| addParticipant | 51356 |
| removeParticipant | 29359 |
| registerProduct | 118327 |
| requestTransfer | 56226 |
| acceptTransfer | 37467 |
| cancelTransfer | 28220 |
| reportStolen | 33154 |
| recoverProduct | 32915 |
| Contract Deployment | 1244119 |

The final integrated results are reported separately because the number of tests differs from the original before-and-after comparison.

Disable gas reporting after measurement:

```powershell
$env:REPORT_GAS="false"
```

### Gas Measurement Files

- [Baseline Gas Report](gas/gas-before.txt)
- [Optimized Gas Report](gas/gas-after.txt)
- [Baseline Contract](gas/ProductAuthenticityTracker-before.sol)
- [Final Gas Report](gas/gas-final.txt)
- [Formatted Gas Evaluation](gas/GasEvaluation.md)

## Environment Configuration

Create a local .env file using .env.example as a template.

For PowerShell:

```powershell
Copy-Item .env.example .env
```

Required environment variables for testnet operations:

```env
SEPOLIA_RPC_URL=
PRIVATE_KEY=
ETHERSCAN_API_KEY=
```

Replace the empty values with your own testnet credentials.

Security requirements:

- Keep the .env file excluded from GitHub.
- Never commit private keys.
- Never share wallet recovery phrases.
- Never publish API credentials.
- Use a dedicated testnet wallet.

Local automated tests can run without these credentials.

## Deployment

Deploy the smart contract:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Existing Deployment Information

| Property | Value |
|---|---|
| Network | Ethereum Sepolia Testnet |
| Chain ID | 11155111 |
| Contract Name | ProductAuthenticityTracker |
| Compiler | Solidity 0.8.24 |
| Optimization | Enabled, 200 runs |
| EVM Version | Paris |
| Verification Status | Exact Match |

**Contract Address:**

```text
0x158D0770eb31007f554fA8690C643CA7aA080888
```

[View Deployed Contract](https://sepolia.etherscan.io/address/0x158D0770eb31007f554fA8690C643CA7aA080888)

The existing verified deployment can be inspected without deploying another contract.

Running the deployment command again creates a new deployment and may produce a different contract address.

## Contract Verification

The deployed smart contract source code is verified on Etherscan with Exact Match status.

Verification command for the existing deployment:

```bash
npx hardhat verify --network sepolia 0x158D0770eb31007f554fA8690C643CA7aA080888
```

[Verified Contract Source Code](https://sepolia.etherscan.io/address/0x158D0770eb31007f554fA8690C643CA7aA080888#code)

The final local compiled runtime bytecode was compared directly with the deployed Sepolia runtime bytecode.

Result:

```text
Bytecode Match: true
```

This confirms that the final local runtime bytecode matches the deployed contract.

## On-Chain Transactions

Three successful state-changing transactions were executed on the deployed smart contract.

| Transaction | Function | Status | Evidence |
|---|---|---|---|
| Add Participant | addParticipant | Success | [View Transaction](https://sepolia.etherscan.io/tx/0xe8dc254294291604793941c7192229317c74833bbf72210e3d2740daf9444a55) |
| Register Product | registerProduct | Success | [View Transaction](https://sepolia.etherscan.io/tx/0x7d8e7a948d9889ac1fa36d93bcc55253e29a56ef05d33bea919767def771a2f0) |
| Report Stolen Product | reportStolen | Success | [View Transaction](https://sepolia.etherscan.io/tx/0x150679b57b693a08ed1cdd93ad4351f3604619b1dfe7210148edbbc3115ee11f) |

The transactions demonstrate participant authorization, product registration and theft management on the public test network.

Public product verification was also performed to inspect the registered product and its theft status.

## Final Project Validation

A fresh copy of the public GitHub repository was cloned into a separate directory.

Dependencies were installed, the smart contract was compiled, and all automated tests were executed without private environment credentials.

| Validation | Result |
|---|---|
| Fresh GitHub Clone | Passed |
| Dependency Installation | Completed with audit warnings |
| Solidity Compilation | Passed |
| Automated Tests | 53 passing |
| Failed Tests | 0 |
| Statement Coverage | 100% |
| Branch Coverage | 92.68% |
| Function Coverage | 100% |
| Line Coverage | 100% |
| Final Slither Findings | 3 |
| Slither High Findings | 0 |
| Slither Medium Findings | 0 |
| Gas Evaluation | Completed |
| Sepolia Deployment | Successful |
| Etherscan Verification | Exact Match |
| Runtime Bytecode Comparison | True |
| Successful Write Transactions | 3 |
| GitHub Contributors | 8 |

## Privacy and Data Storage

The smart contract stores hashed product identifiers and metadata hashes instead of storing detailed product information directly on the blockchain.

Detailed product information can be maintained off-chain.

This approach reduces on-chain storage requirements and limits direct exposure of product information.

Blockchain addresses, stored hashes and transaction records remain publicly visible.

Hashing does not provide complete confidentiality, particularly when the original information is predictable.

Personal or confidential information should not be stored directly on the public blockchain.

## Blockchain vs Centralized Database

| Aspect | Blockchain | Centralized Database |
|---|---|---|
| Transparency | Publicly verifiable records | Depends on database access |
| Data Integrity | Tamper-resistant transaction history | Depends on administrative controls |
| Trust | Distributed network with contract-based permissions | Central authority |
| Performance | Limited by network capacity | Generally faster |
| Transaction Cost | Gas fees | Infrastructure and maintenance costs |
| Privacy | Public records require careful data handling | Greater control over data visibility |

Blockchain is useful for supply chain tracking when multiple participants require a shared and independently verifiable record.

A centralized database may be more suitable when privacy, high throughput and low transaction costs are the main priorities.

## Limitations

- Blockchain cannot independently guarantee physical product authenticity.
- Physical serial labels may still be cloned.
- Custody transfers depend on the participation of authorized users.
- Administrator permissions introduce a degree of centralized control.
- Blockchain transactions require gas fees.
- Public blockchain storage has privacy and scalability limitations.
- Static security analysis cannot guarantee the absence of all vulnerabilities.
- The current implementation is intended for academic testnet use rather than production deployment.

Additional physical authentication mechanisms, such as tamper-evident labels, may help strengthen the connection between physical products and blockchain records.

## Academic Purpose and AI Declaration

This project was developed for educational purposes as part of the CYB433 Blockchain Technology course at Taibah University.

AI-assisted tools were used for learning, debugging, documentation and development support.

Team members are responsible for reviewing, understanding, testing and validating their contributions.

All final project deliverables are a collective responsibility of the eight team members.

---

**Taibah University | CYB433 | Group 4 | Section F2**