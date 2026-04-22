import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { validateAdminToken } from "../../utils/adminAuth";

const AdminLogin = () => {
  const [tokenInput, setTokenInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const token = tokenInput.trim();
    const validation = validateAdminToken(token);

    if (!validation.valid) {
      toast.error("Invalid admin token. Please use a valid admin JWT.");
      return;
    }

    localStorage.setItem("adminToken", token);
    toast.success("Admin token verified.");
    navigate("/admin");
  };

  return (
    <>
      <section className="heroSection adminHero">
        <Navbar />
      </section>
      <section className="adminLogin">
        <div className="adminLoginCard">
          <h1 className="heading">ADMIN LOGIN</h1>
          <p>Paste your admin JWT token to access the dashboard.</p>
          <form onSubmit={handleSubmit}>
            <textarea
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Enter admin Bearer token value"
              required
            />
            <button type="submit">Access Dashboard</button>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AdminLogin;
