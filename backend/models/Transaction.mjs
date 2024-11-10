import mongoose from "../configs/db.mjs";

const transactionSchema = new mongoose.Schema({
  transactionId: { type: String, unique: true, required: true },
  relatedBookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true,
  },
  category: { type: String, required: true },
  tags: { type: [String] },
  vendor: { type: String },
  amount: { type: Number, required: true },
  dateOfTransaction: { type: Date, required: true },
  dateAdded: { type: Date, default: Date.now },
});

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
