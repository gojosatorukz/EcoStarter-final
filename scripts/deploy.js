const hre = require("hardhat");

async function main() {
  console.log("Starting Final Project deployment...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const EcoToken = await hre.ethers.getContractFactory("EcoToken");
  const token = await EcoToken.deploy();
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("EcoToken deployed to:", tokenAddress);

  const CrowdFunding = await hre.ethers.getContractFactory("CrowdFunding");
  const crowdFunding = await CrowdFunding.deploy(tokenAddress);
  await crowdFunding.waitForDeployment();
  const crowdFundingAddress = await crowdFunding.getAddress();
  console.log("CrowdFunding deployed to:", crowdFundingAddress);

  console.log("Transferring token ownership to CrowdFunding...");
  const tx = await token.transferOwnership(crowdFundingAddress);
  await tx.wait();
  console.log("Ownership transferred! System is ready.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});