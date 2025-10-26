require("dotenv").config();
const { ethers } = require("ethers");
const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ErrorHandler = require("../utils/errorHandler");

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const RPC_URL = process.env.RPC_URL;

const provider = new ethers.JsonRpcProvider(RPC_URL);

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)"
];

exports.getContractInfo = asyncErrorHandler(async (req, res, next) => {
  if (!RPC_URL || !CONTRACT_ADDRESS) {
    return next(
      new ErrorHandler("Server configuration error: missing environment variables.", 500)
    );
  }

  if (!ethers.isAddress(CONTRACT_ADDRESS)) {
    return next(new ErrorHandler("Invalid contract address provided.", 400));
  }

  const contract = new ethers.Contract(CONTRACT_ADDRESS, ERC20_ABI, provider);
  const [name, symbol, decimals, totalSupply] = await Promise.all([
    contract.name(),
    contract.symbol(),
    contract.decimals(),
    contract.totalSupply(),
  ]);

  const formattedSupply = ethers.formatUnits(totalSupply, decimals);

  res.status(200).json({
    success: true,
    data: {
      name,
      symbol,
      totalSupply: formattedSupply,
    },
  });
});
