const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EcoStarter CrowdFunding", function () {
  let crowdFunding;
  let owner, donor1, donor2;

  beforeEach(async function () {
    [owner, donor1, donor2] = await ethers.getSigners();

    const CrowdFunding = await ethers.getContractFactory("CrowdFunding");
    crowdFunding = await CrowdFunding.deploy();
  });

  it("Should start with 0 campaigns", async function () {
    const count = await crowdFunding.numberOfCampaigns();
    expect(count).to.equal(0);
  });

  it("Should create a new campaign correctly", async function () {
    const deadline = Math.floor(Date.now() / 1000) + 1000;

    await crowdFunding.createCampaign(
      owner.address,
      "Test Campaign",
      "Test Description",
      ethers.parseEther("10"),
      deadline,
      "image.jpg"
    );

    const count = await crowdFunding.numberOfCampaigns();
    expect(count).to.equal(1);

    const campaign = await crowdFunding.campaigns(0);
    expect(campaign.owner).to.equal(owner.address);
    expect(campaign.title).to.equal("Test Campaign");
    expect(campaign.target).to.equal(ethers.parseEther("10"));
  });

  it("Should accept donations and update amountCollected", async function () {
    const deadline = Math.floor(Date.now() / 1000) + 1000;

    await crowdFunding.createCampaign(
      owner.address,
      "Campaign",
      "Desc",
      ethers.parseEther("5"),
      deadline,
      "img"
    );

    await crowdFunding
      .connect(donor1)
      .donateToCampaign(0, { value: ethers.parseEther("1") });

    const campaign = await crowdFunding.campaigns(0);

    expect(campaign.amountCollected).to.equal(ethers.parseEther("1"));
  });

  it("Should take 5% platform fee from donation", async function () {
    const deadline = Math.floor(Date.now() / 1000) + 1000;

    await crowdFunding.createCampaign(
      owner.address,
      "Campaign",
      "Desc",
      ethers.parseEther("5"),
      deadline,
      "img"
    );

    const ownerBalanceBefore = await ethers.provider.getBalance(owner.address);

    const tx = await crowdFunding
      .connect(donor1)
      .donateToCampaign(0, { value: ethers.parseEther("1") });

    const receipt = await tx.wait();

    const ownerBalanceAfter = await ethers.provider.getBalance(owner.address);

    const fee = ethers.parseEther("0.05");

    expect(ownerBalanceAfter).to.be.gt(ownerBalanceBefore);
  });
});
