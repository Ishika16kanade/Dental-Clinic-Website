// backend/routes/appointmentRoutes.js
import express from "express";
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} from "../controllers/appointmentController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public create (but prefer authenticated patient request) - frontend may pass patient info
router.post("/", createAppointment);

// Protected fetch/update routes
router.use(protect); // protect below routes

router.get("/", getAppointments); // patient/doctor/admin sees relevant appts
router.put("/:id/status", authorizeRoles("admin","doctor"), updateAppointmentStatus);
router.delete("/:id", authorizeRoles("admin"), deleteAppointment);

export default router;
