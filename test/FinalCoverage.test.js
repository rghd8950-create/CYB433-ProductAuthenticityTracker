const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Final Coverage Test", function () {
  it("rejects participant removal using zero address", async function () {
    const [admin] = await ethers.getSigners();

    const Tracker = await ethers.getContractFactory(
      "ProductAuthenticityTracker"
    );

    const tracker = await Tracker.deploy();
    await tracker.waitForDeployment();

    const role = await tracker.MANUFACTURER_ROLE();

    await expect(
      tracker.connect(admin).removeParticipant(
        ethers.ZeroAddress,
        role
      )
    ).to.be.revertedWithCustomError(
      tracker,
      "InvalidAddress"
    );
  });
});
