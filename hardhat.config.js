require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },

  defaultNetwork: "localhost",

  networks: {
    // Local Hardhat network (the one you run with `npx hardhat node`)
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
    },

    // Optional mainnet fork placeholder (disabled for now)
    // You can enable later for MEV simulation
    /*
    hardhat: {
      forking: {
        url: process.env.ALCHEMY_RPC_URL || "",
        blockNumber: 20600000,
      },
    },
    */

    // Optional external networks (ignore for now)
    /*
    mainnet: {
      url: process.env.ALCHEMY_RPC_URL || "",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
    */
  },

  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY || "",
  },
};
