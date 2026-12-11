const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();

    const network = await ethers.provider.getNetwork();

    if (network.chainId !== 11155111n) {
        throw new Error("Expected Sepolia network");
    }

    console.log("Deploying with account:", deployer.address);

    const Tracker = await ethers.getContractFactory(
        "ProductAuthenticityTracker"
    );

    const tracker = await Tracker.deploy();

    await tracker.waitForDeployment();

    console.log("Contract address:", await tracker.getAddress());

    console.log(
        "Deployment transaction:",
        tracker.deploymentTransaction().hash
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});