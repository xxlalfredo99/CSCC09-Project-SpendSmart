// models/Budgeting.js
const mongoose = require('mongoose');

const budgetingSchema = new mongoose.Schema({
  type: { type: String, required: true },
  limit: { type: Number, required: true },
  currentAmount: { type: Number, default: 0 },
  reset: { type: String, required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' },
});

module.exports = mongoose.model('Budgeting', budgetingSchema);