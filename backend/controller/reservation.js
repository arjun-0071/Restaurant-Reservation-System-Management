import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";
import { PendingReservation } from "../models/pendingReservation.js";
import { sendReservationEmail } from "../utils/email.js";


const send_reservation = async (req, res, next) => {
  const { firstName, lastName, email, date, time, phone } = req.body;
  if (!firstName || !lastName || !email || !date || !time || !phone) {
    return next(new ErrorHandler("Please Fill Full Reservation Form!", 400));
  }

  try {
    // Create pending reservation with token generation
    const pendingReservation = new PendingReservation({
      firstName,
      lastName,
      email,
      date,
      time,
      phone,
    });

    // Generate confirmation token
    const confirmationToken = pendingReservation.generateConfirmationToken();
    await pendingReservation.save();

    // Send confirmation email
    await sendReservationEmail({ firstName, lastName, email, date, time, phone }, confirmationToken);

    res.status(200).json({
      success: true,
      message: "Reservation request sent! Please check your email and click the confirmation link to complete your reservation.",
    });
  } catch (error) {
    // Handle email configuration errors
    if (error.message.includes("Email service not configured")) {
      return next(new ErrorHandler("Email service is not configured. Please contact support.", 500));
    }

    // Handle email sending errors
    if (error.code === 'EAUTH' || error.code === 'ECONNREFUSED' || error.responseCode) {
      return next(new ErrorHandler("Failed to send confirmation email. Please check your email address and try again.", 400));
    }

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(validationErrors.join(', '), 400));
    }

    // Handle other errors
    return next(error);
  }
};

export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: reservations.length,
      reservations,
    });
  } catch (error) {
    return next(error);
  }
};

export const updateReservationStatus = async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return next(new ErrorHandler("Status is required.", 400));
  }

  if (!["Pending", "Confirmed", "Cancelled"].includes(status)) {
    return next(
      new ErrorHandler(
        "Invalid status. Allowed values: Pending, Confirmed, Cancelled.",
        400
      )
    );
  }

  try {
    const reservation = await Reservation.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!reservation) {
      return next(new ErrorHandler("Reservation not found.", 404));
    }

    return res.status(200).json({
      success: true,
      message: "Reservation status updated successfully.",
      reservation,
    });
  } catch (error) {
    return next(error);
  }
};

export const confirmReservation = async (req, res, next) => {
  const { token } = req.params;

  try {
    // Find pending reservation with matching token
    const pendingReservation = await PendingReservation.findOne({
      confirmationToken: token,
      tokenExpires: { $gt: Date.now() }
    });

    if (!pendingReservation) {
      return next(new ErrorHandler("Invalid or expired confirmation token.", 400));
    }

    // Create confirmed reservation
    await Reservation.create({
      firstName: pendingReservation.firstName,
      lastName: pendingReservation.lastName,
      email: pendingReservation.email,
      date: pendingReservation.date,
      time: pendingReservation.time,
      phone: pendingReservation.phone,
      status: "Confirmed"
    });

    // Delete pending reservation
    await PendingReservation.findByIdAndDelete(pendingReservation._id);

    res.status(200).json({
      success: true,
      message: "Reservation confirmed successfully! We look forward to serving you.",
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteReservation = async (req, res, next) => {
  const { id } = req.params;

  try {
    const reservation = await Reservation.findByIdAndDelete(id);
    if (!reservation) {
      return next(new ErrorHandler("Reservation not found.", 404));
    }

    return res.status(200).json({
      success: true,
      message: "Reservation deleted successfully.",
    });
  } catch (error) {
    return next(error);
  }
};

export const confirmReservation = async (req, res, next) => {
  const { token } = req.params;

  try {
    // Find pending reservation by token
    const pendingReservation = await PendingReservation.findOne({
      confirmationToken: token,
      tokenExpires: { $gt: Date.now() }
    });

    if (!pendingReservation) {
      return next(new ErrorHandler("Invalid or expired confirmation token.", 400));
    }

    // Create confirmed reservation
    const confirmedReservation = new Reservation({
      firstName: pendingReservation.firstName,
      lastName: pendingReservation.lastName,
      email: pendingReservation.email,
      date: pendingReservation.date,
      time: pendingReservation.time,
      phone: pendingReservation.phone,
      status: "Confirmed"
    });

    await confirmedReservation.save();

    // Delete pending reservation
    await PendingReservation.findByIdAndDelete(pendingReservation._id);

    return res.status(200).json({
      success: true,
      message: "Reservation confirmed successfully!",
      reservation: {
        id: confirmedReservation._id,
        firstName: confirmedReservation.firstName,
        lastName: confirmedReservation.lastName,
        email: confirmedReservation.email,
        date: confirmedReservation.date,
        time: confirmedReservation.time,
        phone: confirmedReservation.phone,
        status: confirmedReservation.status
      }
    });
  } catch (error) {
    return next(error);
  }
};

export default send_reservation;

