import express from "express";
import { sendContactUsEmail } from "../config/mailSender.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }

  try {
    // Send email to doctor's email address (SMTP_USER)
    await sendContactUsEmail(process.env.SMTP_USER, { name, email, phone, subject, message });
    res.status(200).json({ message: "Message sent successfully to the doctor." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || "Server error" });
    }

});

export default router;
