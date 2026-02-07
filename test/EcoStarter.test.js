const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EcoStarter Full System Test", function () {
  let ecoToken, crowdFunding;
  let owner, donor, creator;

  beforeEach(async function () {
    [owner, donor, creator] = await ethers.getSigners();

    // 1. Сначала деплоим Токен
    const EcoToken = await ethers.getContractFactory("EcoToken");
    ecoToken = await EcoToken.deploy();
    await ecoToken.waitForDeployment(); // Ждем деплоя
    const tokenAddress = await ecoToken.getAddress();

    // 2. Деплоим Краудфандинг (ПЕРЕДАЕМ АДРЕС ТОКЕНА!)
    const CrowdFunding = await ethers.getContractFactory("CrowdFunding");
    crowdFunding = await CrowdFunding.deploy(tokenAddress);
    await crowdFunding.waitForDeployment();
    const crowdAddress = await crowdFunding.getAddress();

    // 3. ВАЖНО: Передаем права, чтобы Краудфандинг мог печатать токены
    await ecoToken.transferOwnership(crowdAddress);
  });

  // Тест 1: Создание кампании
  it("Should create a new campaign correctly", async function () {
    const deadline = Math.floor(Date.now() / 1000) + 3600; // +1 час
    
    // Создаем
    await crowdFunding.connect(creator).createCampaign(
      creator.address,
      "Test Title",
      "Desc",
      ethers.parseEther("10"),
      deadline,
      "img.jpg"
    );

    // Проверяем
    const campaigns = await crowdFunding.getCampaigns();
    expect(campaigns[0].title).to.equal("Test Title");
    expect(campaigns[0].target).to.equal(ethers.parseEther("10"));
  });

  // Тест 2: Главный тест (Донат + Комиссия + Токены)
  it("Should process donation, take 5% fee, and mint tokens", async function () {
    // 1. Создаем кампанию
    const deadline = Math.floor(Date.now() / 1000) + 3600;
    await crowdFunding.connect(creator).createCampaign(
        creator.address, "Help Ocean", "Desc", ethers.parseEther("10"), deadline, "img"
    );

    // 2. Донатим 10 ETH
    const donationAmount = ethers.parseEther("10");
    
    // Запоминаем баланс Админа (Owner) ДО доната
    const adminBalanceBefore = await ethers.provider.getBalance(owner.address);

    // Выполняем Донат от лица Донора
    await crowdFunding.connect(donor).donateToCampaign(0, { value: donationAmount });

    // --- ПРОВЕРКИ ---

    // А) Проверяем, что Донор получил токены (10 ETH * 100 = 1000 ECO)
    const expectedTokens = ethers.parseEther("1000");
    const donorTokenBalance = await ecoToken.balanceOf(donor.address);
    expect(donorTokenBalance).to.equal(expectedTokens);

    // Б) Проверяем Комиссию 5% (0.5 ETH)
    // Баланс админа должен увеличиться ровно на 0.5 ETH
    const expectedFee = ethers.parseEther("0.5");
    const adminBalanceAfter = await ethers.provider.getBalance(owner.address);
    expect(adminBalanceAfter - adminBalanceBefore).to.equal(expectedFee);
  });
});