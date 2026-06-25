import express from "express";
const router = express.Router();
import Users from "../models/User.js";

router.get("/", async (req, res) => {
  try {
    const user = await Users.find();
    if (!user) return res.status(404).json({ message: "User is not avilble" });
    
    const a = [];
    user.map((u) => {
      if (u.role === "Student")
        a.push({
          name: u.name,
          id: u._id,
          course: u.course,
          email: u.email,
          date:u.createdAt,
        });
    });
    res.status(200).json({
      success: true,
      a,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;
