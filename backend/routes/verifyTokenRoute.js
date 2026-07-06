const express = require("express");
const router = express.Router();

const {
  verifyToken,
} = require("../controllers/verifyTokenController");
const VerifyToken = require("../middlewares/authMiddleware");

router.get("/verify-token",VerifyToken, verifyToken);

module.exports = router;