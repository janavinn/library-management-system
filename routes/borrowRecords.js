// routes/borrowRecords.js
const express = require('express');
const { BorrowRecord } = require('../models');
const adminAuth = require('../middleware/adminAuth');
const studentAuth = require('../middleware/studentAuth');  // add this for student login
const router = express.Router();

// -------------------- ADMIN SIDE -------------------- //

// Admin: list all borrow records
router.get('/', adminAuth, async (req, res) => {
  const records = await BorrowRecord.find()
    .populate('book')
    .populate('student')
    .sort({ createdAt: -1 });
  res.json(records);
});

// -------------------- STUDENT SIDE -------------------- //

// Student: check their borrowed books
router.get('/my-borrows', studentAuth, async (req, res) => {
  try {
    const studentId = req.user._id; // studentAuth should set req.user
    const borrows = await BorrowRecord.find({ student: studentId, status: "borrowed" })
      .populate('book');

    res.json({
      count: borrows.length,
      books: borrows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching borrowed books" });
  }
});

module.exports = router;
