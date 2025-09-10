// middleware/studentAuth.js
const jwt = require("jsonwebtoken");
const { Student } = require("../models");

module.exports = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // Bearer token
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Student.findById(decoded.id);
    if (!student) return res.status(401).json({ message: "Invalid student" });

    req.user = student; // attach student details
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized student" });
  }
};
