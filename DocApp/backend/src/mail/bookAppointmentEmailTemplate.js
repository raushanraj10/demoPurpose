export function bookAppointmentEmailTemplate({
  name,
  email,
  phone,
  age,
  gender,
  date,
  timeSlot,
  referredBy,
}) {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f1f5f9; padding: 40px 20px;">
      <tr>
        <td align="center">
          <table cellpadding="0" cellspacing="0" border="0" width="600" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12);">
            <tr>
              <td style="background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%); padding: 40px 35px; text-align: center;">
                <table cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td align="center">
                      <div style="width: 80px; height: 80px; background: #3B9B92; border-radius: 50%; margin: 0 auto 20px; display: inline-block; line-height: 80px; text-align: center; box-shadow: 0 8px 20px rgba(59, 155, 146, 0.4);">
                        <span style="color: #ffffff; font-size: 40px;">✓</span>
                      </div>
                      <h1 style="margin: 0 0 8px; color: #ffffff; font-size: 26px; font-weight: 700;">
                        New Appointment Booking
                      </h1>
                      <p style="margin: 0; color: rgba(255, 255, 255, 0.8); font-size: 14px;">
                        Patient Appointment Request Received
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="background: #f8fafc; padding: 15px 35px; border-bottom: 2px solid #e2e8f0;">
                <table cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td width="50%" style="padding-right: 10px;">
                      <div style="background: rgba(59, 155, 146, 0.1); border-radius: 6px; padding: 10px 15px; border-left: 3px solid #3B9B92;">
                        <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; margin-bottom: 3px;">Status</div>
                        <div style="color: #3B9B92; font-size: 14px; font-weight: 700;">● Pending Reply</div>
                      </div>
                    </td>
                    <td width="50%" style="padding-left: 10px;">
                      <div style="background: #fef3c7; border-radius: 6px; padding: 10px 15px; border-left: 3px solid #f59e0b;">
                        <div style="color: #92400e; font-size: 11px; font-weight: 600; text-transform: uppercase; margin-bottom: 3px;">Priority</div>
                        <div style="color: #b45309; font-size: 14px; font-weight: 700;">High Priority</div>
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding: 35px;">
                <div style="text-align: center; margin-bottom: 30px;">
                  <div style="display: inline-block; background: #f0fdfc; border: 2px solid #3B9B92; border-radius: 8px; padding: 10px 20px;">
                    <span style="color: #64748b; font-size: 12px; font-weight: 600;">Received: </span>
                    <span style="color: #1e293b; font-size: 13px; font-weight: 700;">
                      ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      at ${new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>

                <h2 style="margin: 0 0 8px; color: #1e293b; font-size: 22px; font-weight: 700;">Appointment Details</h2>
                <p style="margin: 0 0 25px; color: #64748b; font-size: 14px;">Review and respond to this patient appointment request</p>

                <div style="background: #f8fafc; border-radius: 10px; padding: 25px; margin-bottom: 25px; border: 2px solid #e2e8f0;">
                  <div style="margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">FULL NAME</div>
                    <div style="color: #1e293b; font-size: 17px; font-weight: 700;">${name || "Not provided"}</div>
                  </div>

                  <div style="border-top: 1px solid #cbd5e1; padding-top: 18px; margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">EMAIL ADDRESS</div>
                    <div style="font-size: 15px;">
                      ${
                        email
                          ? `<a href="mailto:${email}" style="color: #3B9B92; text-decoration: none; font-weight: 600;">${email}</a>`
                          : '<span style="color: #94a3b8;">Not provided</span>'
                      }
                    </div>
                  </div>

                  <div style="border-top: 1px solid #cbd5e1; padding-top: 18px; margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">PHONE NUMBER</div>
                    <div style="font-size: 15px;">
                      ${
                        phone
                          ? `<a href="tel:${phone}" style="color: #3B9B92; text-decoration: none; font-weight: 600;">${phone}</a>`
                          : '<span style="color: #94a3b8;">Not provided</span>'
                      }
                    </div>
                  </div>

                  <div style="border-top: 1px solid #cbd5e1; padding-top: 18px; margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">AGE</div>
                    <div style="color: #1e293b; font-size: 15px; font-weight: 700;">${age || "Not provided"}</div>
                  </div>

                  <div style="border-top: 1px solid #cbd5e1; padding-top: 18px; margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">GENDER</div>
                    <div style="color: #1e293b; font-size: 15px; font-weight: 700;">${gender || "Not provided"}</div>
                  </div>

                  <div style="border-top: 1px solid #cbd5e1; padding-top: 18px; margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">DATE</div>
                    <div style="color: #1e293b; font-size: 15px; font-weight: 700;">${date || "Not provided"}</div>
                  </div>

                  <div style="border-top: 1px solid #cbd5e1; padding-top: 18px; margin-bottom: 18px;">
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;">TIME SLOT</div>
                    <div style="color: #1e293b; font-size: 15px; font-weight: 700;">${timeSlot || "Not provided"}</div>
                  </div>

                  <div>
                    <div style="color: #64748b; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px;">REFERRED BY</div>
                    <div style="color: #1e293b; font-size: 15px; font-weight: 700;">${referredBy || "Not provided"}</div>
                  </div>
                </div>

                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 30px;">
                  <tr>
                    <td align="center">
                      <table cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="padding-right: 8px;">
                            <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #3B9B92 0%, #2d7a73 100%); color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600; font-size: 14px; box-shadow: 0 4px 12px rgba(59, 155, 146, 0.3);">
                              📧 Reply via Email
                            </a>
                          </td>
                          <td style="padding-left: 8px;">
                            <a href="tel:${phone}" style="display: inline-block; background: #2c3e50; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600; font-size: 14px; box-shadow: 0 4px 12px rgba(44, 62, 80, 0.3);">
                              📞 Call Patient
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <div style="background: linear-gradient(135deg, #f0fdfc 0%, #ecfdf5 100%); border-radius: 10px; padding: 25px; border-left: 4px solid #3B9B92;">
                  <h3 style="margin: 0 0 18px; color: #1e293b; font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">DR. CONSULTATION HEALTHCARE</h3>

                  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="font-size: 14px; color: #475569;">
                    <tr>
                      <td width="30" valign="top" style="padding-bottom: 10px;">
                        <span style="font-size: 18px;">📍</span>
                      </td>
                      <td style="padding-bottom: 10px; line-height: 1.6;">
                        123 Medical Center, Healthcare City, PIN - 123456
                      </td>
                    </tr>
                    <tr>
                      <td width="30" valign="top" style="padding-bottom: 10px;">
                        <span style="font-size: 18px;">📞</span>
                      </td>
                      <td style="padding-bottom: 10px; line-height: 1.6;">
                        <a href="tel:+919876543210" style="color: #3B9B92; text-decoration: none; font-weight: 600;">+91 98765 43210</a> / 
                        <a href="tel:+911234567890" style="color: #3B9B92; text-decoration: none; font-weight: 600;">+91 12345 67890</a>
                      </td>
                    </tr>
                    <tr>
                      <td width="30" valign="top" style="padding-bottom: 10px;">
                        <span style="font-size: 18px;">✉️</span>
                      </td>
                      <td style="padding-bottom: 10px; line-height: 1.6;">
                        <a href="mailto:info@doctorconsult.com" style="color: #3B9B92; text-decoration: none; font-weight: 600;">info@doctorconsult.com</a>
                      </td>
                    </tr>
                    <tr>
                      <td width="30" valign="top">
                        <span style="font-size: 18px;">🕒</span>
                      </td>
                      <td style="line-height: 1.6;">
                        Mon - Sat: 9:00 AM - 6:00 PM | Sunday: Closed
                      </td>
                    </tr>
                  </table>
                </div>
              </td>
            </tr>

            <tr>
              <td style="background: #2c3e50; padding: 25px 35px; text-align: center;">
                <p style="margin: 0 0 8px; color: #94a3b8; font-size: 13px; line-height: 1.6;">
                  Automated notification from your website appointment form<br />
                  Please respond within 24 hours for optimal patient care
                </p>
                <p style="margin: 0; color: #64748b; font-size: 12px;">
                  © ${new Date().getFullYear()} Dr. Consultation Healthcare. All rights reserved.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
`;
}
