import express from "express";
const router = express.Router();
import Books from "../models/Book.model.js";

router.post("/", async (req, res) => {
  try {
    const book = await Books.create(req.body);
    res.status(201).json({
      success: true,
      message: "Book Added Successfully",
      book,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;
