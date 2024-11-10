import mongoose from "../configs/db.mjs";

const bookSchema = new mongoose.Schema({
  bookId: { type: String, unique: true, required: true },
  dateCreated: { type: Date, default: Date.now },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  sharedId: { type: String },
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
