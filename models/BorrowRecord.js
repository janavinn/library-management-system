// models/BorrowRecord.js
const mongoose = require('mongoose');

const borrowRecordSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  borrowDate: { type: Date, required: true, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date }, // Null if not yet returned
  returned: { type: Boolean, default: false },
  finePaid: { type: Boolean, default: false },
  fineAmount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('BorrowRecord', borrowRecordSchema);