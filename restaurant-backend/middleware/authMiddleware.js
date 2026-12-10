const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const requireAdmin = async (req, res, next) => {
  try {
    const token = req.cookies?.restaurant_admin_token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please log in as an administrator"
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.sub);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Administrator account no longer exists"
      });
    }

    req.admin = {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Your session is invalid or has expired. Please log in again."
    });
  }
};

module.exports = requireAdmin;
