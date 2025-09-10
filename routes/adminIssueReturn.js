const express = require('express');
const adminAuth = require('../middleware/adminAuth');
const BorrowRecord = require('../models/BorrowRecord');
const Book = require('../models/Book');
const Student = require('../models/Student');
const router = express.Router();

const LOAN_DAYS = 14; // You can move to settings later

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

// Issue book to student
router.post('/issue', adminAuth, async (req, res) => {
  const { studentId, bookId } = req.body;
  const student = await Student.findById(studentId);
  const book = await Book.findById(bookId);

  if (!student || !book) return res.status(404).json({ message: "Student or book not found" });
  if (book.status !== 'available') return res.status(400).json({ message: "Book not available" });

  const borrowDate = new Date();
  const dueDate = addDays(borrowDate, LOAN_DAYS);

  const record = new BorrowRecord({
    student: student._id,
    book: book._id,
    borrowDate,
    dueDate,
    status: 'borrowed'
  });
  await record.save();

  book.status = 'borrowed';
  await book.save();

  res.json({ message: "Book issued successfully", record });
});

// Return book (admin)
router.post('/return', adminAuth, async (req, res) => {
  const { recordId } = req.body;
  const record = await BorrowRecord.findById(recordId).populate('book');
  if (!record || !['borrowed','overdue'].includes(record.status))
    return res.status(404).json({ message: "Active borrow record not found" });

  record.returnDate = new Date();
  record.status = 'returned';
  await record.save();

  record.book.status = 'available';
  await record.book.save();

  res.json({ message: "Book marked as returned", record });
});

module.exports = router;