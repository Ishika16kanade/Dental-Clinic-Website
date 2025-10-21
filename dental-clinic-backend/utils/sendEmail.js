// backend/utils/sendEmail.js
import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, html }) => {
  // 1. Create the transporter INSIDE the function
  //    By now, dotenv.config() has run and the variables are loaded.
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 2. Set mail options
  const mailOptions = {
    from: `"Superspeciality Dental Clinic" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };

  // 3. Send the mail
  await transporter.sendMail(mailOptions);
};

export default sendEmail;