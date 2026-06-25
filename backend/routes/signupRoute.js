import express from "express";
const router = express.Router();
import bcrypt from "bcrypt";
import User from "../models/User.js";

router.post("/", async (req, res) => {
  const { name, email, course, password } = req.body;

  try { 
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });
    const hashPassword = await bcrypt.hash(password, 5);
    const user = await User.create({
      name,
      email,
      course,
      password: hashPassword,
    });
    res.status(201).json({
      success: true,
      message: "Account created successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;
