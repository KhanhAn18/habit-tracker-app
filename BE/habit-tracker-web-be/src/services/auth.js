const jwt = require("jsonwebtoken");

function generateAccessToken(payload) {
  console.log("ACCESS_TOKEN_SECRET:", process.env.ACCESS_TOKEN_SECRET); // 👈 log ra để kiểm tra
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
}

function generateRefreshToken(payload) {
  console.log("REFRESH_TOKEN_SECRET:", process.env.REFRESH_TOKEN_SECRET); // 👈 log ra để kiểm tra
  return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  });
}

module.exports = { generateAccessToken, generateRefreshToken };
