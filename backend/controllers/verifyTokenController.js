const jwt = require("jsonwebtoken");

const verifyToken = async (req, res) => {
  try {
    // const authHeader = req.headers.authorization;


    res.status(200).json({
      success: true,
      message: "Token is valid",
      user: req.user,
    });

  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token",
      error: error.message,
    });
  }
};

module.exports = {
  verifyToken,
};