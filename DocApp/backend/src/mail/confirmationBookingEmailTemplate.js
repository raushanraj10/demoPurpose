export function appointmentConfirmationEmailTemplate({ name, date, timeSlot }) {
  return `
    <html>
    <body style="font-family: Arial, sans-serif; background: #f1f5f9; padding: 20px;">
      <h2 style="color: #3b9b92;">Appointment Confirmation</h2>
      <p>Dear ${name},</p>
      <p>Thank you for booking your appointment with us.</p>
      <p>Your appointment is scheduled on <strong>${date}</strong> at <strong>${timeSlot}</strong>.</p>
      <p>We look forward to seeing you!</p>
      <p>Best regards,</p>
      <p>Dr. Consultation Healthcare</p>
    </body>
    </html>
  `;
}
