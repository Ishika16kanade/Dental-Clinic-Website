// backend/routes/userRoutes.js
import express from "express";
import { registerUser, authUser, getUserProfile,verifyOtp, forgotPassword,
  resetPassword } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", authUser);
router.get("/profile", protect, getUserProfile);
router.post("/verify-otp",verifyOtp);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
export default router;
