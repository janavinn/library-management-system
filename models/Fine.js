// models/BorrowRecord.js
const mongoose = require('mongoose');

const fineSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  borrowRecord: { type: mongoose.Schema.Types.ObjectId, ref: 'BorrowRecord', required: true },
  amount: { type: Number, required: true },
  paid: { type: Boolean, default: false },
  paidDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Fine', fineSchema);