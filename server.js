// server.js
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Update these with your email and app password
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yourgmail@gmail.com", // your Gmail address
    pass: "your-app-password", // your Gmail app password (not your main password)
  },
});

app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;
  const mailOptions = {
    from: email,
    to: "yourgmail@gmail.com", // your receiving email
    subject: `Contact Form Submission from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  };
  try {
    await transporter.sendMail(mailOptions);
    res.status(200).send("Email sent");
  } catch (error) {
    res.status(500).send("Error sending email");
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
