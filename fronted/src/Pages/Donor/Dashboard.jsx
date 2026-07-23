import React from "react";
import { useNavigate } from "react-router-dom";
import "./Donor.css";

const Dashboard = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/donor/login");
  };

  return (
    <div className="dashboard">

      <h1>Donor Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Blood Group</h3>
          <p>O+</p>
        </div>

        <div className="card">
          <h3>Total Donations</h3>
          <p>12</p>
        </div>

        <div className="card">
          <h3>Life Credits</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Last Donation</h3>
          <p>10 July 2026</p>
        </div>

      </div>

      <div className="quick-actions">

        <button onClick={() => navigate("/donor/profile")}>
          Profile
        </button>

        <button onClick={() => navigate("/donor/history")}>
          Donation History
        </button>

        <button onClick={() => navigate("/donor/certificate")}>
          Certificate
        </button>

        <button onClick={logout}>
          Logout
        </button>

      </div>

      <div className="request-box">

        <h2>Emergency Requests</h2>

        <table>

          <thead>

            <tr>
              <th>Hospital</th>
              <th>Blood Group</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>City Hospital</td>
              <td>O+</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td>Ruby Hospital</td>
              <td>O+</td>
              <td>Accepted</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;