const express = require("express");
const router = express.Router();
const { getContractInfo } = require("../controllers/dariuszApitestController");

router.get("/", getContractInfo);

module.exports = router;
