import React from "react";
import "./Login.css";

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        {/* Logo */}
        <img src="/logo.png" alt="LeaseLedger Logo" className="login-logo" />
        <h1 className="login-title">LeaseLedger</h1>

        {/* Welcome text */}
        <h2 className="welcome-text">Welcome !</h2>

        {/* Form */}
        <form className="login-form">
          <input
            type="text"
            placeholder="Username"
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            className="login-input"
          />

          <div className="forgot-text">Forgot Password</div>

          <button type="submit" className="login-button">Login</button>
          <button type="button" className="signup-button">Sign in</button>
        </form>
      </div>
    </div>
  );
}
