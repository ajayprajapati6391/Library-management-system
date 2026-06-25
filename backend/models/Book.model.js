import mongoose from "mongoose";
const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title must be required"] },
    author: { type: String, required: [true, "Author must be required"] },
    course: { type: Number, required: [true, "Course must be required"] },
    category: { type: String, required: [true, "Category must be required"] },
    publisher: { type: String, required: [true, "Publisher must be required"] },
    rack_no: { type: Number, required: [true, "Rack No must be required"] },
    pages: {
      type: Number,
      required: [true, "Total Page No of Books must be required"],
    },
    total_books: {
      type: Number,
      required: [true, "Quntatity of books  must be required"],
    },
    description: { type: String },
  },
  { timestamps: true },
);

const Books = mongoose.model("Books", BookSchema);

export default Books;
