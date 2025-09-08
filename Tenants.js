import React, { useState } from "react";
import './Tenants.css';

export default function TenantPage() {
  const [tenants, setTenants] = useState([]);
  const [formData, setFormData] = useState({
    username: "",
    contact: "",
    unit: "",
    rent: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!formData.username || !formData.contact || !formData.unit || !formData.rent) {
      alert("Please fill in all fields");
      return;
    }
    setTenants([...tenants, { ...formData, id: Date.now() }]);
    setFormData({ username: "", contact: "", unit: "", rent: "" });
  };

  const handleClear = () => {
    setFormData({ username: "", contact: "", unit: "", rent: "" });
  };

  const handleDelete = (id) => {
    setTenants(tenants.filter((t) => t.id !== id));
  };

  const handleEdit = (id) => {
    alert(`Redirect to edit page for tenant ID: ${id}`);
    
  };

  return (
    <div className="container">
      {/* Sidebar Navbar */}
      <div className="sidebar">
        <ul>
          <li>Home</li>
          <li>Tenants</li>
          <li>Payments</li>
          <li>Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        {/* Tenant Form */}
        <div className="main-tenants">
        {/* Form Section */}
        <div className="form-tenants">
          <input type="text" placeholder="Username" />
          <input type="text" placeholder="Amount to Pay" />
          <input type="text" placeholder="Date" />

          <div className="button-tenants-group">
            <button className="add-t">Add</button>
            <button className="clear-t">Clear</button>
          </div>
        </div>

        {/* Payments Card */}
        <div className="card-tenants">
          <h3>Total tenants</h3>
        </div>
      </div>
      </div>
    </div>
  );
}
