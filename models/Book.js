const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    version: { type: Number, default: 1 },
    category: { type: String },
    isbn: { type: String, sparse: true },
    available: { type: Boolean, default: true },
    borrowedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', default: null },
    borrowDate: { type: Date, default: null },
    barcode: { type: String, required: true, unique: true },
    dueDate: { type: Date, default: null },
}, { timestamps: true });

// Enable text search on title and author
bookSchema.index({ title: 'text', author: 'text' });

module.exports = mongoose.model('Book', bookSchema);