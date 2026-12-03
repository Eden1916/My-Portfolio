const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

// Configure Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// POST: Send contact form message to your Gmail
router.post("/", async (req, res) => {
  try {
const { name, email, message } = req.body;
const subject = "New Portfolio Contact Message";
console.log("Received contact form data:", req.body);
console.log("Validation:", {
  name: !!name,
  email: !!email,
  message: !!message,
});
    // Validate required fields
    if (!name || !email || !message) {
  return res.status(400).json({
    success: false,
    message: "Please fill in all required fields.",
  });
}

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Prevent excessively large submissions
    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 200 ||
      message.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "Your submitted information is too long.",
      });
    }

    // Send email
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: `
You received a new message from your portfolio.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
  console.error("Contact form email error:", error);

  return res.status(500).json({
    success: false,
    message: error.message || "Unable to send your message.",
  });
}
});

module.exports = router;
