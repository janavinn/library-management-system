// models/Student.js
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  usn: { type: String, required: true, unique: true },     // University Serial Number or Student ID
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  department: { type: String },
  year: { type: Number },                                  // Academic year (e.g. 1,2,3,4)
  phone: { type: String },
  // Add more fields as needed (profile pic, address, etc.)
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);