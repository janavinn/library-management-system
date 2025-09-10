//routes/auth.js//
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Student } = require('../models');
const router = express.Router();

// Signup route
router.post('/signup', async (req, res) => {
  const { usn, username, email, password } = req.body; // <-- use username here

  try {
    const existingUser = await Student.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newStudent = new Student({ usn, username, email, password: hashedPassword }); // <-- use username here
    await newStudent.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error in signup", error: error.message });
  }
});

// Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ token, student: { id: student._id, name: student.name, email: student.email, usn: student.usn } });
  } catch (error) {
    res.status(500).json({ message: "Error in login", error });
  }
});

module.exports = router;
