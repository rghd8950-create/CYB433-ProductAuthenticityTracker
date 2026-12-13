const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("06_Joud integration tests", function () {
  let tracker, admin, manufacturer, distributor, retailer, outsider;
  let M, D, R, serial, metadata;

  beforeEach(async function () {
    [admin, manufacturer, distributor, retailer, outsider] =
      await ethers.getSigners();

    const Factory = await ethers.getContractFactory(
      "ProductAuthenticityTracker"
    );

    tracker = await Factory.deploy();
    await tracker.waitForDeployment();

    M = await tracker.MANUFACTURER_ROLE();
    D = await tracker.DISTRIBUTOR_ROLE();
    R = await tracker.RETAILER_ROLE();

    serial = ethers.id("JOUD-PRODUCT-001");
    metadata = ethers.id("Integration test metadata");

    await tracker.addParticipant(manufacturer.address, M);
    await tracker.addParticipant(distributor.address, D);
    await tracker.addParticipant(retailer.address, R);

    await tracker.connect(manufacturer)
      .registerProduct(serial, metadata);
  });

  it("preserves product state after unauthorized cancellation", async function () {
    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);

    const before = await tracker.getProduct(serial);

    await expect(
      tracker.connect(outsider).cancelTransfer(serial)
    ).to.be.reverted;

    const after = await tracker.getProduct(serial);

    expect(after.currentCustodian).to.equal(before.currentCustodian);
    expect(after.pendingCustodian).to.equal(before.pendingCustodian);
    expect(after.stage).to.equal(before.stage);
  });

  it("isolates theft status between different products", async function () {
    const secondSerial = ethers.id("JOUD-PRODUCT-002");

    await tracker.connect(manufacturer)
      .registerProduct(secondSerial, metadata);

    await tracker.connect(manufacturer).reportStolen(serial);

    expect((await tracker.getProduct(serial)).stolen)
      .to.equal(true);

    expect((await tracker.getProduct(secondSerial)).stolen)
      .to.equal(false);

    await tracker.connect(manufacturer)
      .requestTransfer(secondSerial, distributor.address);

    await tracker.connect(distributor)
      .acceptTransfer(secondSerial);

    expect((await tracker.getProduct(secondSerial)).currentCustodian)
      .to.equal(distributor.address);

    expect((await tracker.getProduct(serial)).currentCustodian)
      .to.equal(manufacturer.address);
  });

  it("preserves product state after repeated theft reporting", async function () {
    await tracker.connect(manufacturer).reportStolen(serial);

    const before = await tracker.getProduct(serial);

    await expect(
      tracker.connect(manufacturer).reportStolen(serial)
    ).to.be.reverted;

    const after = await tracker.getProduct(serial);

    expect(after.stolen).to.equal(true);
    expect(after.currentCustodian).to.equal(before.currentCustodian);
    expect(after.stage).to.equal(before.stage);
  });
});

