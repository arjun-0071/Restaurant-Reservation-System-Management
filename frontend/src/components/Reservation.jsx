import React, { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";

const Reservation = () => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
  const [reservationDetails, setReservationDetails] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      date: "",
      time: "",
      email: "",
      phone: "",
    },
  });

  const handleReservation = async (formData) => {
    try {
      const { data } = await axios.post(
        `${apiBaseUrl}/api/v1/reservation/send`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setReservationDetails(formData);
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Reservation failed. Please try again.");
    }
  };

  const handleNewReservation = () => {
    setReservationDetails(null);
  };

  return (
    <section className="reservation" id="reservation">
      <div className="container">
        <div className="banner">
          <img src="/reservation.png" alt="res" />
        </div>
        <div className="banner">
          {reservationDetails ? (
            <div className="reservation_details_box">
              <h1>RESERVATION REQUEST SENT</h1>
              <p>Thank you for your reservation request! A confirmation email has been sent to your email address. Please check your email and click the confirmation link to complete your reservation.</p>
              <div className="reservation_details">
                <p><strong>Name:</strong> {reservationDetails.firstName} {reservationDetails.lastName}</p>
                <p><strong>Email:</strong> {reservationDetails.email}</p>
                <p><strong>Phone:</strong> {reservationDetails.phone}</p>
                <p><strong>Date:</strong> {reservationDetails.date}</p>
                <p><strong>Time:</strong> {reservationDetails.time}</p>
                <p><strong>Status:</strong> Pending Email Confirmation</p>
              </div>
              <button onClick={handleNewReservation} className="new_reservation_btn">
                Make Another Reservation
              </button>
            </div>
          ) : (
            <div className="reservation_form_box">
              <h1>MAKE A RESERVATION</h1>
              <p>For Further Questions, Please Call</p>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
                Note: A confirmation email will be sent with a link to complete your reservation.
              </p>
              <form onSubmit={handleSubmit(handleReservation)}>
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                    {...register("firstName", {
                      required: "First name is required.",
                      minLength: {
                        value: 3,
                        message: "First name must be at least 3 characters.",
                      },
                      maxLength: {
                        value: 30,
                        message: "First name cannot exceed 30 characters.",
                      },
                    })}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    {...register("lastName", {
                      required: "Last name is required.",
                      minLength: {
                        value: 3,
                        message: "Last name must be at least 3 characters.",
                      },
                      maxLength: {
                        value: 30,
                        message: "Last name cannot exceed 30 characters.",
                      },
                    })}
                  />
                </div>
                <p className="error-text">{errors.firstName?.message || errors.lastName?.message}</p>
                <div>
                  <input
                    type="date"
                    placeholder="Date"
                    {...register("date", {
                      required: "Reservation date is required.",
                    })}
                  />
                  <input
                    type="time"
                    placeholder="Time"
                    {...register("time", {
                      required: "Reservation time is required.",
                    })}
                  />
                </div>
                <p className="error-text">{errors.date?.message || errors.time?.message}</p>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="email_tag"
                    {...register("email", {
                      required: "Email is required.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address.",
                      },
                    })}
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    {...register("phone", {
                      required: "Phone number is required.",
                      pattern: {
                        value: /^(\+91[\s-]?)?[6-9]\d{9}$/,
                        message:
                          "Enter a valid Indian mobile number. Example: 9876543210 or +91 9876543210",
                      },
                    })}
                  />
                </div>
                <p className="error-text">{errors.email?.message || errors.phone?.message}</p>
                <button type="submit" disabled={isSubmitting}>
                  RESERVE NOW{" "}
                  <span>
                    <HiOutlineArrowNarrowRight />
                  </span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Reservation;
