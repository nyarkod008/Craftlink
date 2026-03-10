import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState("customer");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/verify-otp");
  };

  return (
    <div className="cl-login-page">
      <div className="cl-login-card">
        <div className="cl-login-header">
          <div className="cl-login-logo">CraftLink</div>
          <h1 className="cl-login-title">Welcome Back</h1>
          <p className="cl-login-subtitle">
            Sign in to continue to your account
          </p>
        </div>

        <div className="cl-login-toggle">
          <button
            type="button"
            className={`cl-login-toggle__option ${
              accountType === "customer" ? "cl-login-toggle__option--active" : ""
            }`}
            onClick={() => setAccountType("customer")}
          >
            Customer
          </button>
          <button
            type="button"
            className={`cl-login-toggle__option ${
              accountType === "provider" ? "cl-login-toggle__option--active" : ""
            }`}
            onClick={() => setAccountType("provider")}
          >
            Service Provider
          </button>
        </div>

        <form onSubmit={handleSubmit} className="cl-login-form">
          <label className="cl-login-label">
            Phone Number
            <input
              type="tel"
              className="cl-login-input"
              placeholder="+233 55 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="cl-login-button">
            Get OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

