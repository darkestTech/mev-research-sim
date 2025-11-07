const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("🚀 Deploying contracts with:", deployer.address);

  const MockToken = await hre.ethers.getContractFactory("MockToken");
  const tokenA = await MockToken.deploy("TokenA", "TKA", hre.ethers.parseEther("1000000"));
  const tokenB = await MockToken.deploy("TokenB", "TKB", hre.ethers.parseEther("1000000"));

  await tokenA.waitForDeployment();
  await tokenB.waitForDeployment();

  console.log("✅ TokenA deployed:", await tokenA.getAddress());
  console.log("✅ TokenB deployed:", await tokenB.getAddress());

  const MockDEX = await hre.ethers.getContractFactory("MockDEX");
  const dex = await MockDEX.deploy(
    await tokenA.getAddress(),
    await tokenB.getAddress(),
    hre.ethers.parseEther("1000"),
    hre.ethers.parseEther("1000")
  );

  await dex.waitForDeployment();
  console.log("✅ MockDEX deployed:", await dex.getAddress());

  // approve and seed liquidity
  await tokenA.approve(await dex.getAddress(), hre.ethers.parseEther("1000"));
  await tokenB.approve(await dex.getAddress(), hre.ethers.parseEther("1000"));
  console.log("💧 Tokens approved for DEX.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
