// routes/books.js
const express = require('express');
const { Book, BorrowRecord } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();

// Create book
router.post('/', async (req, res) => {
  try {
    const { title, author, year, category, summary, barcode } = req.body;
    if (barcode) {
      const existing = await Book.findOne({ barcode });
      if (existing) return res.status(400).json({ message: 'Barcode already exists' });
    }
    const book = await Book.create({ title, author, year, category, summary, barcode });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: 'Error adding book', error });
  }
});

// List/search books
router.get('/', async (req, res) => {
  try {
    const { q, category } = req.query;
    let filter = {};
    if (category) filter.category = category;

    let books;
    if (q && q.trim() !== "") {
      books = await Book.find({ $text: { $search: q } });
    } else {
      books = await Book.find(filter);
    }
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching books', error });
  }
});

// Update book
router.put('/:id', async (req, res) => {
  try {
    const { title, author, year, category, summary, barcode, status } = req.body;
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, year, category, summary, barcode, status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Book not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating book', error });
  }
});

// Delete book
router.delete('/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting book', error });
  }
});


// Student borrows a book
router.post('/:id/borrow', auth, async (req, res) => {
  try {
    const studentId = req.user.id;
    const bookId = req.params.id;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (!book.available) return res.status(400).json({ message: "Book already borrowed" });

    // Mark book as not available
    book.available = false;
    book.borrowedBy = studentId;
    book.borrowDate = new Date();

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 2 weeks

    book.dueDate = dueDate;
    await book.save();

    // Create borrow record
    const borrowRecord = new BorrowRecord({
      student: studentId,
      book: book._id,
      borrowDate: new Date(),
      dueDate,
      returned: false
    });
    await borrowRecord.save();

    res.json({ message: "Book borrowed successfully", borrowRecord });
  } catch (error) {
    res.status(500).json({ message: 'Error borrowing book', error: error.message });
  }
});

module.exports = router;
