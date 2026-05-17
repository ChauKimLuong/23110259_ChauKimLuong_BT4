const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      EC: -1,
      EM: "Missing Bearer token",
      DT: null
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role
    };
    return next();
  } catch (error) {
    return res.status(401).json({
      EC: -1,
      EM: "Invalid or expired token",
      DT: null
    });
  }
};

module.exports = auth;
