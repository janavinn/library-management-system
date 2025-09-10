// routes/adminDashboard.js
const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const Book = require('../models/Book');
const BorrowRecord = require('../models/BorrowRecord'); // Your borrow records model
const Fine = require('../models/Fine'); // Your fines model

// Dashboard stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalBorrowed = await Book.aggregate([
      { $match: { status: "borrowed" } },
      { $group: { _id: null, count: { $sum: 1 } } }
    ]);
    const totalOverdue = await BorrowRecord.countDocuments({ dueDate: { $lt: new Date() }, returned: false });
    const totalFines = await Fine.aggregate([{ $group: { _id: null, total: { $sum: "$amount" } } }]);
    res.json({
      totalBooks,
      totalBorrowed: totalBorrowed[0]?.count || 0,
      totalOverdue,
      totalFines: totalFines[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ message: "Dashboard error", error: err.message });
  }
});

// Recent activity
router.get('/recent-activity', adminAuth, async (req, res) => {
  try {
    const recent = await BorrowRecord.find({})
      .sort({ updatedAt: -1 })
      .limit(10)
      .populate('student', 'name email')
      .populate('book', 'title author');
    res.json(recent);
  } catch (err) {
    res.status(500).json({ message: "Recent activity error", error: err.message });
  }
});

// Overdue books list for alerts
router.get('/overdue', adminAuth, async (req, res) => {
  try {
    const overdue = await BorrowRecord.find({ dueDate: { $lt: new Date() }, returned: false })
      .populate('student', 'name email')
      .populate('book', 'title author');
    res.json(overdue);
  } catch (err) {
    res.status(500).json({ message: "Overdue error", error: err.message });
  }
});

module.exports = router;