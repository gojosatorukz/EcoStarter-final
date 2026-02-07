# 🌱 EcoStarter — Decentralized Crowdfunding Platform

> A transparent, decentralized crowdfunding platform with built-in ERC-20 rewards, powered by Ethereum smart contracts.

**Course:** Blockchain 1
**Students:**
* Rashiduly Bekzat
* Toilybekov Assylkhan
* Kadyrbai Tolganai

---

## 📌 Introduction

**EcoStarter** is a full-stack Web3 decentralized application (DApp) designed to solve key problems of traditional crowdfunding platforms: lack of transparency, high intermediary fees, and low user engagement.

By leveraging Ethereum smart contracts, EcoStarter enables trustless fundraising, automated money flow, and instant **ERC-20 token rewards** for donors. All critical logic is executed on-chain, ensuring security and immutability.

---

## 🎯 Problem & Solution

### Problems with Traditional Crowdfunding
* ❌ **High Fees:** Platforms charge high fees, reducing funds for creators.
* ❌ **Lack of Trust:** Donors cannot track how funds are used.
* ❌ **No Incentives:** Donors rarely receive immediate value.

### EcoStarter Solution
* ✅ **Transparency:** All transactions are immutable on Ethereum.
* ✅ **Automation:** Smart contracts handle payouts and fees automatically.
* ✅ **Rewards:** Donors receive **ECO Tokens** instantly upon contribution.

---

## 🧱 System Architecture

EcoStarter follows a standard Web3 three-layer architecture:

### 1. Smart Contracts (Backend)
* **`EcoToken.sol`**: An ERC-20 reward token. Minting is restricted and controlled strictly by the Crowdfunding contract logic.
* **`CrowdFunding.sol`**: Manages campaign creation, donations, 5% platform fee deduction, and automatic token distribution.

### 2. Frontend (Client)
* Built with **HTML, CSS, and JavaScript**.
* Uses **Ethers.js (v6)** to communicate with the blockchain via JSON-RPC.
* Updates the UI in real-time based on transaction receipts.

### 3. Wallet & Network
* **MetaMask** is used for transaction signing.
* **Hardhat Localhost** serves as the development blockchain.

---

## 🚀 Core Features

* 📣 **Create Campaigns:** Launch projects with specific targets and deadlines.
* 💸 **Donate ETH:** Direct peer-to-contract transfers.
* 🪙 **Earn Rewards:** Get **100 ECO** tokens for every 1 ETH donated.
* 💼 **Platform Fee:** Automatic **5% commission** sent to the platform owner.
* ⭐ **Promote:** Spend **50 ECO** tokens to feature a campaign (Gold Border).
* 🔄 **Live Status:** Visual indicators for "Active", "Goal Reached", or "Closed" campaigns.

---

## 🪙 Tokenomics & Business Model

### ECO Token Utility
* **Earn:** Donate **1 ETH** → Receive **100 ECO**.
* **Spend:** Pay **50 ECO** → Promote campaign (Featured Status).

### Platform Revenue Model
The smart contract enforces a sustainable business model:
* **5%** of every donation is sent to the Platform Admin.
* **95%** goes directly to the Campaign Creator.

---

## 🛠 Technology Stack

* **Solidity:** Smart Contract Development (v0.8.x)
* **Hardhat:** Local Blockchain environment
* **Ethers.js:** Blockchain Interaction
* **OpenZeppelin:** Standard ERC-20 Implementation
* **MetaMask:** Wallet Provider

---

## ⚙️ Installation & Deployment

### 1. Clone & Install
```bash
git clone https://github.com/gojosatorukz/EcoStarter-final.git
cd Final_Project_EcoStarter
npm install

```

### 2. Start Local Blockchain

```bash
npx hardhat node

```

*Keep this terminal running!*

### 3. Deploy Smart Contracts

Open a second terminal:

```bash
npx hardhat run scripts/deploy.js --network localhost

```

### 4. Configure Frontend

Copy the **Token** and **Crowdfunding** addresses from the terminal output and paste them into `frontend/index.html`:

```javascript
const TOKEN_ADDRESS = "0x...";
const CROWD_ADDRESS = "0x...";

```

---

## 💰 How to Get Test ETH

Since this project runs on the **Hardhat Localhost Network**, you do not need a faucet.

1. When you run `npx hardhat node`, the terminal generates **20 test accounts**.
2. Each account is pre-funded with **10,000 ETH**.
3. **To use them in MetaMask:**
* Copy the `Private Key` of Account #0 (Admin) or Account #1 (User) from the terminal.
* Open MetaMask -> Click on Account Icon -> **Import Account**.
* Paste the Private Key.
* Ensure MetaMask is connected to **Localhost 8545** (Chain ID: 31337).



---

## 🖥 Running the Application

Start the local server:

```bash
npx http-server frontend

```

Open your browser at: `http://127.0.0.1:8080`

---

## 🧪 Automated Testing

We have implemented automated tests to verify the fee logic and token minting.
Run the tests:

```bash
npx hardhat test

```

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
