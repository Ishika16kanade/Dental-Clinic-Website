// backend/controllers/userController.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";
import bcrypt from "bcrypt";



// helper
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// POST /api/users/register
// export const registerUser = async (req, res) => {
//   const { name, email, password, role } = req.body;

//   const exists = await User.findOne({ email });
//   if (exists) return res.status(400).json({ message: "User already exists" });

//   try {
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await User.create({ name, email, password: hashedPassword, role });

//     if (!user) return res.status(400).json({ message: "Invalid user data" });

//     // Generate OTP
//     const otp = Math.floor(100000 + Math.random() * 900000);
//     user.otp = otp;
//     user.otpExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes
//     await user.save();

//     // Email content
//     const registrationHtml = `
//       <h3>Registration Successful</h3>
//       <p>Dear ${user.name},</p>
//       <p>Welcome to <strong>Superspeciality Dental Clinic!</strong></p>
//       <p>Your registration was successful. Please use the following OTP to verify your account:</p>
//       <h2 style="color:#2E86C1;">${otp}</h2>
//       <p>This OTP is valid for the next 10 minutes.</p>
//       <br/>
//       <p>Thank you for registering with us!</p>
//       <p>- Superspeciality Dental Clinic Team</p>
//     `;

//     try {
//       await sendEmail({
//         to: user.email,
//         subject: "Registration Successful - OTP Verification",
//         html: registrationHtml
//       });
//       console.log("OTP email sent");
//     } catch (e) {
//       console.error("Email to user failed", e.message);
//     }

//     // Send response
//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       token: generateToken(user._id),
//       message: "Registration successful. OTP sent to email."
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
  });
};







// POST /api/users/login
// export const authUser = async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });
//   if (user && (await user.matchPassword(password))) {
//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       token: generateToken(user._id),
//     });

//   } else {
//     res.status(401).json({ message: "Invalid email or password" });
//   }
// };


export const authUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 2️⃣ Compare passwords (using bcrypt)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 3️⃣ Create JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // 4️⃣ Send user + token (without password)
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};




// Otp verification
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // const enteredOtp = parseInt(otp, 10);
    // if (!user.otp || user.otp !== enteredOtp) {
    //   return res.status(400).json({ message: "Invalid OTP." });
    // }

    if (Date.now() > user.otpExpiresAt) {
      return res.status(400).json({ message: "OTP has expired." });
    }

    // Mark user as verified
    user.isVerified = true;
    user.otp = null;
    user.otpExpiresAt = null;
    await user.save();

    return res.status(200).json({
      message: "OTP verified successfully!",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    console.error("OTP verification error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};








// GET /api/users/profile  (protected)
export const getUserProfile = async (req, res) => {
  const user = req.user;
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
};



//forgot password


// POST /api/users/forgot-password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "No user found with that email." });
    }

    // Generate reset token
    const resetToken = Math.floor(100000 + Math.random() * 900000); // 6-digit numeric token
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 mins expiry
    await user.save();

    // Email content
    const resetHtml = `
      <h3>Password Reset Request</h3>
      <p>Dear ${user.name},</p>
      <p>You requested to reset your password. Use the OTP below to reset it:</p>
      <h2 style="color:#2E86C1;">${resetToken}</h2>
      <p>This code will expire in 10 minutes.</p>
      <br/>
      <p>If you did not request this, please ignore this email.</p>
      <p>- Superspeciality Dental Clinic Team</p>
    `;

    // Send email
    await sendEmail({
      to: user.email,
      subject: "Password Reset Request - Superspeciality Dental Clinic",
      html: resetHtml,
    });

    res.json({ message: "Reset OTP sent to your email." });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Error sending reset email." });
  }
};


// POST /api/users/reset-password
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found." });

    if (
      !user.resetPasswordToken ||
      user.resetPasswordToken !== Number(otp) ||
      Date.now() > user.resetPasswordExpire
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP." });
    }

    // Update password
    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    user.resetPasswordToken = null;
    user.resetPasswordExpire = null;
    await user.save();

    res.json({ message: "Password reset successful. You can now log in." });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ message: "Server error." });
  }
};
