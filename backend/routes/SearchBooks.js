import express from "express";
const router = express.Router();
import Books from "../models/Book.model.js";

router.get("/", async (req, res) => {
  try {
    const books = await Books.find();
    res.status(200).json({
      success: true,
      message: "Fetch Book Successfully",
      books,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;
