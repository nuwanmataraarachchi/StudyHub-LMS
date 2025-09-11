// backend/src/middlewares/auth.js
const jwt = require("jsonwebtoken");

const authToken = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach id + is_admin directly from token
    req.user = {
      id: decoded.id,
      is_admin: decoded.is_admin,
    };

    next();
  } catch (err) {
    console.error("JWT verification error:", err);
    return res.status(401).json({ message: "Token invalid" });
  }
};

module.exports = authToken; // ✅ CommonJS export
