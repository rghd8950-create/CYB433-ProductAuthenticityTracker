const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("03_Haneen additional tests", function () {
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
  it("preserves custody and stage until each recipient accepts", async function () {
    await register();
    const chain = [manufacturer, distributor, retailer, customer];
    for (let i = 0; i < 3; i++) {
      await tracker.connect(chain[i]).requestTransfer(serial, chain[i+1].address);
      let product = await tracker.getProduct(serial);
      expect(product.stage).to.equal(BigInt(i));
      expect(product.currentCustodian).to.equal(chain[i].address);
      await expect(tracker.connect(chain[i+1]).acceptTransfer(serial))
        .to.emit(tracker, "TransferAccepted")
        .withArgs(serial, chain[i].address, chain[i+1].address, BigInt(i+1));
      product = await tracker.getProduct(serial);
      expect(product.stage).to.equal(BigInt(i+1));
      expect(product.currentCustodian).to.equal(chain[i+1].address);
      expect(product.pendingCustodian).to.equal(ethers.ZeroAddress);
    }
  });
});
