const nodemailer = require("nodemailer");

// Get email service, removing quotes if present
const emailService = process.env.EMAIL_SERVICE?.replace(/^["']|["']$/g, "") || "Gmail";
const emailUser = process.env.EMAIL_USER?.replace(/^["']|["']$/g, "");
// Remove quotes and spaces from password (Gmail app passwords shouldn't have spaces)
const emailPass = process.env.EMAIL_PASS?.replace(/^["']|["']$/g, "").replace(/\s+/g, "");

// Create transporter only if credentials exist
let transporter = null;

const createTransporter = () => {
  const emailService = process.env.EMAIL_SERVICE;
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) return null;

  return nodemailer.createTransport({
    service: emailService,
    auth: { user: emailUser, pass: emailPass }
  });
};

// Initialize transporter
transporter = createTransporter();

// Verify transporter on startup (async, non-blocking)
if (transporter) {
  transporter.verify((error, success) => {
    if (error) {
      console.error("❌ Email transporter verification failed:", error.message);
      console.error("Check your EMAIL_USER and EMAIL_PASS in .env");
    } else {
      console.log("✅ Email transporter verified and ready to send emails");
    }
  });
}

const sendMail = async (options) => {
  // Recreate transporter if it doesn't exist (in case env vars were updated)
  if (!transporter) {
    transporter = createTransporter();
  }

  if (!transporter) {
    const errorMsg = "Email service not configured. Check EMAIL_USER and EMAIL_PASS in .env";
    console.warn(`⚠️ ${errorMsg}`);
    throw new Error(errorMsg);
  }
  
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || `"Club Platform" <${emailUser}>`,
      to: options.to,
      subject: options.subject,
      html: options.html || options.text,
      text: options.text,
    };

    console.log(`📧 Attempting to send email to ${options.to}...`);
    const result = await transporter.sendMail(mailOptions);
    console.log(`✉️ Email sent successfully to ${options.to} (MessageId: ${result.messageId})`);
    return result;
  } catch (error) {
    console.error(`❌ Error sending email to ${options.to}:`, error.message);
    console.error("Full error:", error);
    throw error;
  }
};

module.exports = { sendMail };