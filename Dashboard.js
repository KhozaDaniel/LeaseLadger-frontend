import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  
  const [tenants, setTenants] = useState([]);
  const [payments, setPayments] = useState([]);
  const [outstanding, setOutstanding] = useState([]);

  useEffect(() => {
    // Simulated database fetch
    const tenantData = [
      { id: 1, name: "John Doe", hasPaid: true },
      { id: 2, name: "Jane Smith", hasPaid: false },
      { id: 3, name: "Michael Brown", hasPaid: true },
    ];

    setTenants(tenantData);
    setPayments(tenantData.filter((t) => t.hasPaid));
    setOutstanding(tenantData.filter((t) => !t.hasPaid));
  }, []);

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <ul>
          <li>Home</li>
          <li>Tenants</li>
          <li>Payments</li>
          <li>Logout</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-dash">

        {/* Total Tenants */}
        <div className="dash-card tenants-card">
          <h3>Total Tenants</h3>
          <ul>
            {tenants.map((tenant) => (
              <li key={tenant.id}>{tenant.name}</li>
            ))}
          </ul>
        </div>

        {/* Right-hand side cards */}
        <div className="right-cards">
          <div className="dash-card payment-card">
            <h3>Payment this Month</h3>
            <ul>
              {payments.map((t) => (
                <li key={t.id}>{t.name}</li>
              ))}
            </ul>
          </div>

          <div className="dash-card outstanding-card">
            <h3>Outstanding Payment</h3>
            <ul>
              {outstanding.map((t) => (
                <li key={t.id}>{t.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
