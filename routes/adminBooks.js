// routes/adminBooks.js
const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const { v4: uuidv4 } = require('uuid'); // Used to generate unique IDs

// Middleware to ensure user is an admin
// In a real app, you would check the JWT token for the 'admin' role
const auth = (req, res, next) => {
    // For now, we'll assume the admin is authenticated.
    next();
};

// @route   POST /api/admin/books
// @desc    Add a new book to the library
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        const { title, author, version, isbn } = req.body;

        // Basic validation
        if (!title || !author) {
            return res.status(400).json({ message: 'Title and author are required.' });
        }

        // Generate a unique barcode for each new book instance
        const barcode = uuidv4();

        const newBook = new Book({
            title,
            author,
            version: version || 1,
            isbn: isbn || null, // Ensure isbn is passed as null if not provided
            barcode // Assign the newly generated unique barcode
        });

        const book = await newBook.save();
        res.status(201).json({ message: "Book added successfully!", book });

    } catch (err) {
        console.error(err);
        // Provide a specific message for the duplicate key error
        if (err.code === 11000) {
            return res.status(409).json({ message: "A book with that barcode or ISBN already exists. Please check your input." });
        }
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET /api/admin/books
// @desc    Get all books
// @access  Private (Admin only)
router.get('/', auth, async (req, res) => {
    try {
        const books = await Book.find({});
        res.status(200).json(books);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   DELETE /api/admin/books/:id
// @desc    Delete a book by ID
// @access  Private (Admin only)
router.delete('/:id', auth, async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   PUT /api/admin/books/:id
// @desc    Update a book by ID
// @access  Private (Admin only)
router.put('/:id', auth, async (req, res) => {
    try {
        const { title, author, version, isbn } = req.body;
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            { title, author, version, isbn },
            { new: true }
        );
        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json({ message: 'Book updated successfully!', book: updatedBook });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;