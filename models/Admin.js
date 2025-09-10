// models/Admin.js
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true },  // just required, not unique
  email: { type: String, required: true, unique: true }, // unique key
  password: { type: String, required: true },
  role: { type: String, default: "admin" }
});

module.exports = mongoose.model("Admin", adminSchema);
