const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("05_Amal additional tests", function () {
  let tracker, admin, manufacturer, distributor, retailer, customer, outsider, serial, metadata, M, D, R;
  beforeEach(async function () {
    [admin, manufacturer, distributor, retailer, customer, outsider] = await ethers.getSigners();
    tracker = await (await ethers.getContractFactory("ProductAuthenticityTracker")).deploy();
    await tracker.waitForDeployment();
    M = await tracker.MANUFACTURER_ROLE();
    D = await tracker.DISTRIBUTOR_ROLE();
    R = await tracker.RETAILER_ROLE();
    await tracker.addParticipant(manufacturer.address, M);
    await tracker.addParticipant(distributor.address, D);
    await tracker.addParticipant(retailer.address, R);
    serial = ethers.id("EXTRA-001");
    metadata = ethers.id("Extra product");
  });
  async function register() {
    await tracker.connect(manufacturer).registerProduct(serial, metadata);
  }
  it("blocks acceptance after theft and requires a new request after recovery", async function () {
    await register();
    await tracker.connect(manufacturer).requestTransfer(serial, distributor.address);
    await tracker.connect(manufacturer).reportStolen(serial);
    await expect(tracker.connect(distributor).acceptTransfer(serial))
      .to.be.revertedWithCustomError(tracker, "ProductIsStolen");
    await tracker.recoverProduct(serial);
    const [registered, stolen] = await tracker.connect(outsider).verifyProduct(serial);
    expect(registered).to.equal(true);
    expect(stolen).to.equal(false);
    await expect(tracker.connect(distributor).acceptTransfer(serial))
      .to.be.revertedWithCustomError(tracker, "NotPendingCustodian");
  });
});
