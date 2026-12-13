const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("04_Shouq additional tests", function () {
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
  it("allows a new request after cancellation", async function () {
    await register();
    await tracker.connect(manufacturer).requestTransfer(serial, distributor.address);
    await tracker.connect(manufacturer).cancelTransfer(serial);
    await tracker.connect(manufacturer).requestTransfer(serial, distributor.address);
    expect((await tracker.getProduct(serial)).pendingCustodian).to.equal(distributor.address);
  });
  it("prevents the pending recipient from cancelling custody", async function () {
    await register();
    await tracker.connect(manufacturer).requestTransfer(serial, distributor.address);
    await expect(tracker.connect(distributor).cancelTransfer(serial))
      .to.be.revertedWithCustomError(tracker, "NotCurrentCustodian");
  });
});
