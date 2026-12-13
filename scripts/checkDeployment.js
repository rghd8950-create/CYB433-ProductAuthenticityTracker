const { ethers } = require("hardhat");
async function main() {
  const network = await ethers.provider.getNetwork();
  if (network.chainId !== 11155111n) throw new Error("Expected Sepolia network");
  const address = "0x158d0770eb31007f554fa8690c643ca7aa080888";
  if (await ethers.provider.getCode(address) === "0x") throw new Error("No deployed bytecode");
  const tracker = await ethers.getContractAt("ProductAuthenticityTracker", address);
  const serial = ethers.id("LUXURY-001");
  const [registered, stolen] = await tracker.verifyProduct(serial);
  if (!registered) throw new Error("Demo product not registered");
  console.log("Contract:", address);
  console.log("Registered:", registered, "Stolen:", stolen);
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
