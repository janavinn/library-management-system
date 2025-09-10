// routes/student.js
const express = require('express');
const router = express.Router();
const { Student, Book, BorrowRecord, Fine } = require('../models');
const auth = require('../middleware/auth'); // JWT middleware

router.get('/dashboard', auth, async (req, res) => {
  try {
    // Find the logged-in student by id from JWT
    const student = await Student.findById(req.user.id);

    // Get currently borrowed books
    const borrowedRecords = await BorrowRecord.find({ student: student._id, returned: false }).populate('book');
    const borrowedBooks = borrowedRecords.map(record => ({
      id: record.book._id,
      title: record.book.title,
      author: record.book.author,
      dueDate: record.dueDate,
      dueIn: Math.ceil((new Date(record.dueDate) - Date.now()) / (1000 * 60 * 60 * 24)),
      status: "borrowed",
    }));

    // Get borrowing history
    const historyRecords = await BorrowRecord.find({ student: student._id, returned: true }).populate('book');
    const history = historyRecords.map(record => ({
      id: record.book._id,
      title: record.book.title,
      borrowDate: record.borrowDate,
      returnDate: record.returnDate,
      status: "returned",
    }));

    // Recommended books (just pick a few for demo)
    const recommendedBooks = await Book.find().limit(3);
    const recommended = recommendedBooks.map(book => ({
      id: book._id,
      title: book.title,
      author: book.author,
      status: "available"
    }));

    // New arrivals
    const newArrivalsBooks = await Book.find().sort({ createdAt: -1 }).limit(3);
    const newArrivals = newArrivalsBooks.map(book => ({
      id: book._id,
      title: book.title,
      author: book.author,
      status: "available"
    }));

    // Fines
    const fineObj = await Fine.findOne({ student: student._id });
    const fines = fineObj ? fineObj.amount : 0;

    // Pending returns (books due in next 7 days)
    const pendingReturns = borrowedRecords.filter(record => {
      const days = Math.ceil((new Date(record.dueDate) - Date.now()) / (1000 * 60 * 60 * 24));
      return days <= 7;
    }).length;

    // Dashboard data
    res.json({
      userData: {
        name: student.username,
        id: student.usn,
        email: student.email,
        phone: student.phone || "",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(student.username)}&background=random&color=fff`
      },
      borrowedBooks,
      recommendedBooks: recommended,
      newArrivals,
      history,
      fines,
      pendingReturns,
      totalBorrowed: history.length + borrowedBooks.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Dashboard error", error: err.message });
  }
});

// Get all books currently borrowed by the student
router.get('/borrowed', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const borrowedRecords = await BorrowRecord.find({ student: student._id, returned: false }).populate('book');
    res.json(borrowedRecords);
  } catch (err) {
    res.status(500).json({ message: "Error fetching borrowed books", error: err.message });
  }
});

// Get borrowing history
router.get('/history', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const historyRecords = await BorrowRecord.find({ student: student._id, returned: true }).populate('book');
    res.json(historyRecords);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history", error: err.message });
  }
});

// Get fines
router.get('/fines', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const fines = await Fine.find({ student: student._id, paid: false });
    res.json(fines);
  } catch (err) {
    res.status(500).json({ message: "Error fetching fines", error: err.message });
  }
});

module.exports = router;