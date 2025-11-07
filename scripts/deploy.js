const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("📦 Deploying contracts with account:", deployer.address);

  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", balance.toString());

  const MockDEX = await hre.ethers.getContractFactory("MockDEX");

  const tokenA = "0x0000000000000000000000000000000000000001";
  const tokenB = "0x0000000000000000000000000000000000000002";

  const dex = await MockDEX.deploy(tokenA, tokenB, 1000, 1000);
  await dex.waitForDeployment();

  console.log("✅ MockDEX deployed to:", await dex.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
