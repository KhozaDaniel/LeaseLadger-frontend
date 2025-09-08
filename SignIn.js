import React, { useState } from 'react';
import './SignIn.css';

export default function SignIn() {

  const [form, setForm] = useState({
    name: "",
    lastname: "",
    address: "",
    city: "",
    postalCode: "",
    contactNumber: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/landlords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        alert("Registration successful! Redirecting to login...");
        window.location.href = "/login"; // you’ll make a login page
      } else {
        const data = await res.json();
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      alert("Network error");
    }
  };


  return (
    <div className="SignIn-container">
      <div className="SignIn-box">
        {/* Logo */}
        <img src="/logo.png" alt="LeaseLedger Logo" className="SignIn-logo" />
        <h1 className="SignIn-title">LeaseLedger</h1>

        {/* Form */}
        <form className="SignIn-form" onSubmit={handleSubmit}>
          <input
            type="text"
            onChange={handleChange}
            placeholder="Landlord Username"
            className="SignIn-input"
          />

          <input
            type="text"
            onChange={handleChange}
            placeholder="Landlord Lastname"
            className="SignIn-input"
          />

          <input
            type="text"
            onChange={handleChange}
            placeholder="Home Address"
            className="SignIn-input"
          />

          <input
            type="text"
            onChange={handleChange}
            placeholder="City"
            className="SignIn-input"
          />

          <input
            type="text"
            onChange={handleChange}
            placeholder="Postal Code"
            className="SignIn-input"
          />

          <input
            type="text"
            onChange={handleChange}
            placeholder="Contact Number"
            className="SignIn-input"
          />

          <input
            type="text"
            onChange={handleChange}
            placeholder="Landlord Email"
            className="SignIn-input"
          />

          <input
            type="password"
            onChange={handleChange}
            placeholder="Password"
            className="SignIn-input"
          />

            
        <div className="btn-group">
            <button type="submit" className="SignIn-button">Join</button>
            <button type="button" className="clear-button" onClick={() => setForm({})} >Clear</button>
        </div>
          

        </form>
      </div>
    </div>
  );
}