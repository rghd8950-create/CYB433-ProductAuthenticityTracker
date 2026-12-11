const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("01_Raghad additional tests", function () {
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
  it("keeps two product records independent", async function () {
    await register();
    const second = ethers.id("EXTRA-002");
    const otherMetadata = ethers.id("Other metadata");
    await tracker.connect(manufacturer).registerProduct(second, otherMetadata);
    await tracker.connect(manufacturer).reportStolen(serial);
    expect((await tracker.getProduct(serial)).metadataHash).to.equal(metadata);
    const other = await tracker.getProduct(second);
    expect(other.metadataHash).to.equal(otherMetadata);
    expect(other.stolen).to.equal(false);
  });
  it("rejects the same serial from another authorized manufacturer", async function () {
    await register();
    await tracker.addParticipant(outsider.address, M);
    await expect(tracker.connect(outsider).registerProduct(serial, metadata))
      .to.be.revertedWithCustomError(tracker, "ProductAlreadyRegistered");
  });
});
