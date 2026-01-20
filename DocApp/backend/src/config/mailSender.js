import nodemailer from "nodemailer";
import { config } from "dotenv";
import { contactUsEmailTemplate } from "../mail/contactUsEmailTemplate.js";
import { bookAppointmentEmailTemplate } from "../mail/bookAppointmentEmailTemplate.js";
import { appointmentConfirmationEmailTemplate } from "../mail/confirmationBookingEmailTemplate.js";

config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendContactUsEmail(toEmail, contactDetails) {
  const mailOptions = {
    from: `"Doctor Support" <${process.env.SMTP_USER}>`,
    replyTo: contactDetails.email,
    to: toEmail,
    subject: "New Consultation Request",
    html: contactUsEmailTemplate(contactDetails),
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Contact Us email sent: ${info.messageId}`);
  } catch (error) {
    console.error("Error sending Contact Us email:", error);
    throw error;
  }
}


export async function sendBookAppointmentEmail(toEmail, appointmentDetails) {
  const mailOptions = {
    from: `"Doctor Support" <${process.env.SMTP_USER}>`,
    replyTo: appointmentDetails.email,
    to: toEmail,
    subject: "New Appointment Booking Request",
    html: bookAppointmentEmailTemplate(appointmentDetails),
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Appointment booking email sent: ${info.messageId}`);
  } catch (error) {
    console.error("Error sending appointment booking email:", error);
    throw error;
  }
}

export async function sendAppointmentConfirmationEmail(toEmail, appointmentDetails) {
  const mailOptions = {
    from: `"Doctor Support" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: "Your Appointment Confirmation",
    html: appointmentConfirmationEmailTemplate(appointmentDetails),
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Appointment confirmation email sent: ${info.messageId}`);
  } catch (error) {
    console.error("Error sending confirmation email:", error);
    throw error;
  }
}

