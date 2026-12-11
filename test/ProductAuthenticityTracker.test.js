const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ProductAuthenticityTracker", function () {
  let tracker;
  let admin, manufacturer, distributor, retailer, customer, outsider;
  let M, D, R;
  let serial, metadata;

  beforeEach(async function () {
    [admin, manufacturer, distributor, retailer, customer, outsider] =
      await ethers.getSigners();

    const Factory = await ethers.getContractFactory(
      "ProductAuthenticityTracker"
    );

    tracker = await Factory.deploy();
    await tracker.waitForDeployment();

    M = await tracker.MANUFACTURER_ROLE();
    D = await tracker.DISTRIBUTOR_ROLE();
    R = await tracker.RETAILER_ROLE();

    serial = ethers.id("PRODUCT-001");
    metadata = ethers.id("Luxury product metadata");

    await tracker.addParticipant(manufacturer.address, M);
    await tracker.addParticipant(distributor.address, D);
    await tracker.addParticipant(retailer.address, R);
  });

  async function register() {
    await tracker.connect(manufacturer).registerProduct(serial, metadata);
  }

  async function distribute() {
    await register();
    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);
    await tracker.connect(distributor).acceptTransfer(serial);
  }

  async function reachRetailer() {
    await distribute();
    await tracker.connect(distributor)
      .requestTransfer(serial, retailer.address);
    await tracker.connect(retailer).acceptTransfer(serial);
  }

  // Access Control

  it("01 - Assigns the admin role", async function () {
    expect(await tracker.hasRole(
      await tracker.DEFAULT_ADMIN_ROLE(), admin.address
    )).to.equal(true);
  });

  it("02 - Allows admin to add a participant", async function () {
    await expect(tracker.addParticipant(outsider.address, M))
      .to.emit(tracker, "ParticipantAdded")
      .withArgs(outsider.address, M);
  });

  it("03 - Rejects unauthorized participant management", async function () {
    await expect(
      tracker.connect(outsider).addParticipant(customer.address, M)
    ).to.be.revertedWithCustomError(
      tracker, "AccessControlUnauthorizedAccount"
    );
  });

  it("04 - Rejects zero participant address", async function () {
    await expect(
      tracker.addParticipant(ethers.ZeroAddress, M)
    ).to.be.revertedWithCustomError(tracker, "InvalidAddress");
  });

  it("05 - Rejects invalid roles", async function () {
    await expect(
      tracker.addParticipant(outsider.address, ethers.id("INVALID"))
    ).to.be.revertedWithCustomError(tracker, "InvalidRole");
  });

  it("06 - Rejects duplicate role assignment", async function () {
    await expect(
      tracker.addParticipant(manufacturer.address, M)
    ).to.be.revertedWithCustomError(tracker, "RoleAlreadyAssigned");
  });

  it("07 - Allows admin to remove a participant", async function () {
    await expect(tracker.removeParticipant(manufacturer.address, M))
      .to.emit(tracker, "ParticipantRemoved");

    expect(await tracker.hasRole(M, manufacturer.address))
      .to.equal(false);
  });

  it("08 - Rejects removal of an unassigned role", async function () {
    await expect(
      tracker.removeParticipant(outsider.address, M)
    ).to.be.revertedWithCustomError(tracker, "RoleNotAssigned");
  });

  it("09 - Rejects direct grantRole calls", async function () {
    await expect(
      tracker.grantRole(M, outsider.address)
    ).to.be.revertedWithCustomError(tracker, "UseAddParticipant");
  });

  it("10 - Rejects direct revokeRole calls", async function () {
    await expect(
      tracker.revokeRole(M, manufacturer.address)
    ).to.be.revertedWithCustomError(tracker, "UseRemoveParticipant");
  });

  // Product Registration

  it("11 - Registers a product successfully", async function () {
    await expect(
      tracker.connect(manufacturer).registerProduct(serial, metadata)
    ).to.emit(tracker, "ProductRegistered")
      .withArgs(serial, manufacturer.address);

    const product = await tracker.getProduct(serial);
    expect(product.currentCustodian).to.equal(manufacturer.address);
    expect(product.stage).to.equal(0n);
    expect(product.stolen).to.equal(false);
  });

  it("12 - Rejects unauthorized product registration", async function () {
    await expect(
      tracker.connect(outsider).registerProduct(serial, metadata)
    ).to.be.revertedWithCustomError(
      tracker, "AccessControlUnauthorizedAccount"
    );
  });

  it("13 - Rejects duplicate serial hashes", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer).registerProduct(serial, metadata)
    ).to.be.revertedWithCustomError(tracker, "ProductAlreadyRegistered");
  });

  it("14 - Rejects an empty serial hash", async function () {
    await expect(
      tracker.connect(manufacturer)
        .registerProduct(ethers.ZeroHash, metadata)
    ).to.be.revertedWithCustomError(tracker, "InvalidSerialHash");
  });

  it("15 - Rejects an empty metadata hash", async function () {
    await expect(
      tracker.connect(manufacturer)
        .registerProduct(serial, ethers.ZeroHash)
    ).to.be.revertedWithCustomError(tracker, "InvalidMetadataHash");
  });

  // Custody Transfer

  it("16 - Requests a valid custody transfer", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer)
        .requestTransfer(serial, distributor.address)
    ).to.emit(tracker, "TransferRequested");

    const product = await tracker.getProduct(serial);
    expect(product.pendingCustodian).to.equal(distributor.address);
    expect(product.currentCustodian).to.equal(manufacturer.address);
  });

  it("17 - Transfers custody to the distributor", async function () {
    await distribute();

    const product = await tracker.getProduct(serial);
    expect(product.currentCustodian).to.equal(distributor.address);
    expect(product.stage).to.equal(1n);
    expect(product.pendingCustodian).to.equal(ethers.ZeroAddress);
  });

  it("18 - Transfers custody to the retailer", async function () {
    await reachRetailer();

    const product = await tracker.getProduct(serial);
    expect(product.currentCustodian).to.equal(retailer.address);
    expect(product.stage).to.equal(2n);
  });

  it("19 - Transfers custody to the customer", async function () {
    await reachRetailer();

    await tracker.connect(retailer)
      .requestTransfer(serial, customer.address);

    await tracker.connect(customer).acceptTransfer(serial);

    const product = await tracker.getProduct(serial);
    expect(product.currentCustodian).to.equal(customer.address);
    expect(product.stage).to.equal(3n);
  });

  it("20 - Rejects unauthorized transfer requests", async function () {
    await register();

    await expect(
      tracker.connect(outsider)
        .requestTransfer(serial, distributor.address)
    ).to.be.revertedWithCustomError(tracker, "NotCurrentCustodian");
  });

  it("21 - Rejects acceptance by the wrong recipient", async function () {
    await register();

    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);

    await expect(
      tracker.connect(outsider).acceptTransfer(serial)
    ).to.be.revertedWithCustomError(tracker, "NotPendingCustodian");
  });

  it("22 - Rejects skipping supply-chain stages", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer)
        .requestTransfer(serial, retailer.address)
    ).to.be.revertedWithCustomError(tracker, "InvalidTransfer");
  });

  it("23 - Rejects transfer to zero address", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer)
        .requestTransfer(serial, ethers.ZeroAddress)
    ).to.be.revertedWithCustomError(tracker, "InvalidAddress");
  });

  it("24 - Rejects transfer to the current custodian", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer)
        .requestTransfer(serial, manufacturer.address)
    ).to.be.revertedWithCustomError(tracker, "SelfTransfer");
  });

  it("25 - Rejects duplicate pending transfers", async function () {
    await register();

    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);

    await expect(
      tracker.connect(manufacturer)
        .requestTransfer(serial, distributor.address)
    ).to.be.revertedWithCustomError(tracker, "TransferAlreadyPending");
  });

  it("26 - Cancels a pending transfer", async function () {
    await register();

    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);

    await expect(
      tracker.connect(manufacturer).cancelTransfer(serial)
    ).to.emit(tracker, "TransferCancelled");

    const product = await tracker.getProduct(serial);
    expect(product.pendingCustodian).to.equal(ethers.ZeroAddress);
  });

  it("27 - Rejects cancellation without a pending transfer", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer).cancelTransfer(serial)
    ).to.be.revertedWithCustomError(tracker, "NoPendingTransfer");
  });

  it("28 - Rejects acceptance after recipient role removal", async function () {
    await register();

    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);

    await tracker.removeParticipant(distributor.address, D);

    await expect(
      tracker.connect(distributor).acceptTransfer(serial)
    ).to.be.revertedWithCustomError(tracker, "InvalidTransfer");
  });

  // Stolen Products and Recovery

  it("29 - Allows the custodian to report theft", async function () {
    await register();

    await expect(
      tracker.connect(manufacturer).reportStolen(serial)
    ).to.emit(tracker, "ProductReportedStolen");

    expect((await tracker.getProduct(serial)).stolen)
      .to.equal(true);
  });

  it("30 - Blocks transfer of a stolen product", async function () {
    await register();

    await tracker.connect(manufacturer).reportStolen(serial);

    await expect(
      tracker.connect(manufacturer)
        .requestTransfer(serial, distributor.address)
    ).to.be.revertedWithCustomError(tracker, "ProductIsStolen");
  });

  it("31 - Cancels pending transfer when theft is reported", async function () {
    await register();

    await tracker.connect(manufacturer)
      .requestTransfer(serial, distributor.address);

    await tracker.connect(manufacturer).reportStolen(serial);

    const product = await tracker.getProduct(serial);
    expect(product.pendingCustodian).to.equal(ethers.ZeroAddress);

    await expect(
      tracker.connect(distributor).acceptTransfer(serial)
    ).to.be.revertedWithCustomError(tracker, "ProductIsStolen");
  });

  it("32 - Rejects unauthorized theft reporting", async function () {
    await register();

    await expect(
      tracker.connect(outsider).reportStolen(serial)
    ).to.be.revertedWithCustomError(tracker, "NotCurrentCustodian");
  });

  it("33 - Allows admin to recover a stolen product", async function () {
    await register();

    await tracker.connect(manufacturer).reportStolen(serial);

    await expect(tracker.recoverProduct(serial))
      .to.emit(tracker, "ProductRecovered");

    expect((await tracker.getProduct(serial)).stolen)
      .to.equal(false);
  });

  it("34 - Rejects unauthorized product recovery", async function () {
    await register();

    await tracker.connect(manufacturer).reportStolen(serial);

    await expect(
      tracker.connect(outsider).recoverProduct(serial)
    ).to.be.revertedWithCustomError(
      tracker, "AccessControlUnauthorizedAccount"
    );
  });

  it("35 - Rejects recovery of a non-stolen product", async function () {
    await register();

    await expect(
      tracker.recoverProduct(serial)
    ).to.be.revertedWithCustomError(tracker, "ProductNotStolen");
  });

  // Public Verification

  it("36 - Allows public product verification", async function () {
    await register();

    const result = await tracker.connect(outsider)
      .verifyProduct(serial);

    expect(result[0]).to.equal(true);
    expect(result[1]).to.equal(false);
  });

  it("37 - Identifies an unregistered product", async function () {
    const result = await tracker.verifyProduct(ethers.id("UNKNOWN"));

    expect(result[0]).to.equal(false);
  });

  it("38 - Rejects reading a nonexistent product", async function () {
    await expect(
      tracker.getProduct(ethers.id("UNKNOWN"))
    ).to.be.revertedWithCustomError(tracker, "ProductNotFound");
  });

  it("39 - Rejects further transfer after sale", async function () {
    await reachRetailer();

    await tracker.connect(retailer)
      .requestTransfer(serial, customer.address);

    await tracker.connect(customer).acceptTransfer(serial);

    await expect(
      tracker.connect(customer)
        .requestTransfer(serial, outsider.address)
    ).to.be.revertedWithCustomError(tracker, "InvalidTransfer");
  });

  it("40 - Preserves the lifecycle stage after recovery", async function () {
    await distribute();

    await tracker.connect(distributor).reportStolen(serial);
    await tracker.recoverProduct(serial);

    const product = await tracker.getProduct(serial);
    expect(product.stage).to.equal(1n);
    expect(product.stolen).to.equal(false);
  });
});
