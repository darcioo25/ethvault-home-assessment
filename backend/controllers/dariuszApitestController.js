require("dotenv").config()
const { ethers } = require("ethers");

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const RPC_URL = process.env.RPC_URL;

const provider = new ethers.JsonRpcProvider(RPC_URL);


const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)"
];

exports.getContractInfo = async (req, res) => {
  if (!RPC_URL || !CONTRACT_ADDRESS) {
    console.error("Missing RPC_URL or CONTRACT_ADDRESS in .env file");
    return res.status(500).json({ error: "Server configuration error: missing environment variables." });
  }

  if (!ethers.isAddress(CONTRACT_ADDRESS)) {
    console.error("Invalid contract address provided.");
    return res.status(400).json({ error: "Invalid contract address provided." });
  }

  try {
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ERC20_ABI, provider);
    const [name, symbol, decimals, totalSupply] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.decimals(),
        contract.totalSupply()
    ]);

    const formattedSupply = ethers.formatUnits(totalSupply, decimals);

    const result = { name, symbol, totalSupply: formattedSupply };
    console.log(result); 
    res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching contract info: ", error);
    res.status(500).json({ error: error.message });
  }
};
