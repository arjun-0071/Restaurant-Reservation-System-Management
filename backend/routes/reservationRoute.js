import express from "express";
import { rateLimit } from "express-rate-limit";
import send_reservation, {
  deleteReservation,
  getAllReservations,
  updateReservationStatus,
  confirmReservation,
} from "../controller/reservation.js";
import { isAuthenticatedAdmin } from "../middlewares/auth.js";

const router = express.Router();
const reservationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many reservation attempts from this IP. Please try again after 15 minutes.",
  },
});

router.post("/send", reservationLimiter, send_reservation);
router.get("/confirm/:token", confirmReservation);
router.get("/admin/all", isAuthenticatedAdmin, getAllReservations);
router.put("/admin/:id/status", isAuthenticatedAdmin, updateReservationStatus);
router.delete("/admin/:id", isAuthenticatedAdmin, deleteReservation);

export default router;
