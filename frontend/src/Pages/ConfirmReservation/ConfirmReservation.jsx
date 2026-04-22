import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const ConfirmReservation = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

  useEffect(() => {
    const confirmReservation = async () => {
      try {
        const { data } = await axios.get(`${apiBaseUrl}/api/v1/reservation/confirm/${token}`);
        setMessage(data.message);
        toast.success(data.message);
        // Redirect to home after 3 seconds
        setTimeout(() => {
          navigate("/");
        }, 3000);
      } catch (error) {
        const errorMessage = error?.response?.data?.message || "Failed to confirm reservation.";
        setMessage(errorMessage);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      confirmReservation();
    }
  }, [token, navigate, apiBaseUrl]);

  return (
    <section className="notFound">
      <div className="container">
        <h1>{loading ? "Confirming Reservation..." : "Reservation Status"}</h1>
        <p>{message}</p>
        {!loading && (
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px"
            }}
          >
            Go to Home
          </button>
        )}
      </div>
    </section>
  );
};

export default ConfirmReservation;