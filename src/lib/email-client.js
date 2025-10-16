const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USERNAME,
    pass: process.env.SMTP_PASSWORD,
  },
});

async function sendEmailHTML(to, subject, html) {
  console.log("Mengirim Email");
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email Terkirim:", info.response);
  } catch (error) {
    console.error("Gagal Mengirim Email:", error);
    throw new Error("Gagal Mengirim Email:", error);
  }
}

module.exports = sendEmailHTML;
