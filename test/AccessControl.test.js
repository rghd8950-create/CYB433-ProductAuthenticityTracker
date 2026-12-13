const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("02_Shahad additional tests", function () {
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
  it("rejects participant removal by a manufacturer", async function () {
    await expect(tracker.connect(manufacturer).removeParticipant(distributor.address, D))
      .to.be.revertedWithCustomError(tracker, "AccessControlUnauthorizedAccount");
  });
  it("rejects registration after manufacturer role removal", async function () {
    await tracker.removeParticipant(manufacturer.address, M);
    await expect(tracker.connect(manufacturer).registerProduct(serial, metadata))
      .to.be.revertedWithCustomError(tracker, "AccessControlUnauthorizedAccount");
  });
  it("rejects removal using an invalid role", async function () {
    await expect(tracker.removeParticipant(manufacturer.address, ethers.id("INVALID")))
      .to.be.revertedWithCustomError(tracker, "InvalidRole");
  });
});
