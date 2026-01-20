import express from "express";
import {
  sendBookAppointmentEmail,
  sendAppointmentConfirmationEmail,
} from "../config/mailSender.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, phone, age, gender, date, timeSlot, referredBy } = req.body;

  // Basic validation
  if (!name || !email || !date || !timeSlot) {
    return res.status(400).json({
      error: "Name, email, date, and time slot are required.",
    });
  }

  try {
    // Send email to doctor
    await sendBookAppointmentEmail(process.env.SMTP_USER, {
      name,
      email,
      phone,
      age,
      gender,
      date,
      timeSlot,
      referredBy,
    });

    // Send confirmation email to patient
    await sendAppointmentConfirmationEmail(email, {
      name,
      date,
      timeSlot,
    });

    res.status(200).json({
      message:
        "Appointment request sent successfully, and confirmation sent to patient.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || "Server error" });
  }
});

export default router;
