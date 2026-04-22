import mongoose from "mongoose";
import validator from "validator";
import crypto from "crypto";

const reservationSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: [3, "First name must be of at least 3 Characters."],
      maxLength: [30, "First name cannot exceed 30 Characters."],
    },
    lastName: {
      type: String,
      required: true,
      minLength: [3, "Last name must be of at least 3 Characters."],
      maxLength: [30, "Last name cannot exceed 30 Characters."],
    },
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      validate: [validator.isEmail, "Provide a valid email"],
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (value) {
          return /^(\+91[\s-]?)?[6-9]\d{9}$/.test(value);
        },
        message:
          "Phone number must be a valid Indian mobile number (10 digits), with optional +91 country code.",
      },
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
    confirmationToken: {
      type: String,
    },
    tokenExpires: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Generate confirmation token
reservationSchema.methods.generateConfirmationToken = function() {
  const token = crypto.randomBytes(32).toString('hex');
  this.confirmationToken = crypto.createHash('sha256').update(token).digest('hex');
  this.tokenExpires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  return token;
};

export const Reservation = mongoose.model("Reservation", reservationSchema);
