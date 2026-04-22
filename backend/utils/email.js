import nodemailer from "nodemailer";

export const sendReservationEmail = async (reservationData, confirmationToken) => {
  const { firstName, lastName, email, date, time, phone } = reservationData;

  // For development/testing: log the email instead of sending
  console.log("=== RESERVATION EMAIL (DEVELOPMENT MODE) ===");
  console.log(`To: ${email}`);
  console.log(`Subject: Confirm Your Restaurant Reservation`);
  console.log(`Confirmation Token: ${confirmationToken}`);
  console.log(`Confirmation URL: ${process.env.FRONTEND_URL || "http://localhost:5175"}/confirm-reservation/${confirmationToken}`);
  console.log("Reservation Details:", { firstName, lastName, email, date, time, phone });
  console.log("==========================================");

  // For development: return early without sending email
  return;
};
