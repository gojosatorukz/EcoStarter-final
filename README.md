# 🌱 EcoStarter — Decentralized Crowdfunding Platform

> A transparent, decentralized crowdfunding platform with built-in ERC-20 rewards, powered by Ethereum smart contracts.

**Course:** Blockchain 1
**Students:**

* Rashiduly Bekzat
* Toilybekov Assylkhan
* Kadyrbai Tolganai

---

## 📌 Introduction

EcoStarter is a full-stack Web3 decentralized application (DApp) designed to solve key problems of traditional crowdfunding platforms — lack of transparency, high intermediary fees, and low user engagement.

By leveraging Ethereum smart contracts, EcoStarter enables trustless fundraising, automated money flow, and instant ERC-20 token rewards for donors.

All critical logic is executed on-chain, ensuring security, transparency, and immutability.

---

## 🎯 Problem & Solution

### Problems with Traditional Crowdfunding

* High platform fees reduce funds for campaign creators
* Opaque fund management reduces donor trust
* Donors receive no immediate incentives

### EcoStarter Solution

* 🔍 **Transparency:** All transactions are recorded on Ethereum
* 🤖 **Automation:** Smart contracts handle payouts and fees
* 🪙 **Incentives:** Donors receive instant ECO token rewards

---

## 🧱 System Architecture

EcoStarter follows a standard Web3 three-layer architecture:

### Smart Contracts (Backend)

* **EcoToken.sol**

  * ERC-20 reward token
  * Minting controlled by the crowdfunding contract

* **CrowdFunding.sol**

  * Campaign creation and management
  * Donation handling
  * Platform fee logic
  * Reward token distribution
  * Campaign promotion logic

### Frontend (Client)

* HTML, CSS, JavaScript
* Ethers.js for blockchain communication
* Real-time UI updates after transactions

### Wallet & Network

* MetaMask for wallet integration
* Hardhat Localhost network for development and testing

---

## 🚀 Core Features

* 📣 Create decentralized crowdfunding campaigns
* 💸 Donate ETH directly via smart contracts
* 🪙 Receive ECO tokens instantly on donation
* 💼 Automatic 5% platform fee deduction
* ⭐ Promote campaigns using ECO tokens
* 🔄 Real-time balance and campaign status updates

---

## 🪙 Tokenomics & Business Model

### ECO Token Utility

**Earn:**

* Donate **1 ETH → Receive 100 ECO**

**Spend:**

* Pay **50 ECO → Promote campaign (Gold Border / Featured)**

### Platform Revenue Model

* 5% platform fee from each donation
* 95% of funds go directly to the campaign owner
* Fee logic enforced on-chain by smart contracts

This ensures sustainability while maintaining transparency.

---

## 🛠 Technology Stack

* **Solidity** — Smart contract development
* **Hardhat** — Local blockchain, testing & deployment
* **Ethers.js (v6)** — Frontend ↔ Blockchain integration
* **OpenZeppelin** — ERC-20 standard implementation
* **MetaMask** — Wallet & transaction signing

---

## ⚙️ Local Setup & Deployment

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Local Blockchain

```bash
npx hardhat node
```

### 3. Deploy Smart Contracts

```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 4. Configure Frontend

Copy deployed addresses into:

```
frontend/index.html
```

Set:

* `TOKEN_ADDRESS`
* `CROWD_ADDRESS`

---

## 🖥 Running the Frontend

```bash
cd frontend
npx http-server
```

Open in browser:

```
http://127.0.0.1:8080
```

MetaMask configuration:

* Network: Localhost 8545
* Chain ID: 31337

---

## 🧪 Automated Testing

Run the test suite:

```bash
npx hardhat test
```

Tests validate:

* Campaign creation
* Donation handling
* Amount collected tracking
* Platform fee logic
* Core crowdfunding flow

---

## 🔐 Smart Contract Logic Highlights

* Separation of concerns between token and crowdfunding logic
* Controlled token minting via ownership transfer
* On-chain fee enforcement
* Secure reward distribution
* Approval-based token spending for promotion feature

---

## 📊 Project Status

* ✅ Fully functional smart contracts
* ✅ ERC-20 reward token implemented
* ✅ Frontend integrated with blockchain
* ✅ Business logic deployed and tested
* ✅ Ready for demonstration and evaluation