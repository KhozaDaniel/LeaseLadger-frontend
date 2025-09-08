import React from "react";
import "./Payments.css";

const Payments = () => {
  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          <li>Home</li>
          <li>Tenants</li>
          <li>Payments</li>
          <li>Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Form Section */}
        <div className="form-section">
          <input type="text" placeholder="Username" />
          <input type="text" placeholder="Amount to Pay" />
          <input type="text" placeholder="Date" />

          <div className="button-group">
            <button className="add-p">Add</button>
            <button className="clear-p">Clear</button>
          </div>
        </div>

        {/* Payments Card */}
        <div className="card">
          <h3>Payments</h3>
        </div>
      </div>
    </div>
  );
};

export default Payments;
