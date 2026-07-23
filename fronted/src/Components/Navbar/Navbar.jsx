import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaTint } from "react-icons/fa";
import {
  FaBars,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const [showNotification, setShowNotification] = useState(false);

  // Check if current page is Admin
  const isAdminPage = location.pathname.startsWith("/admin");

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // ===========================
  // ADMIN NAVBAR
  // ===========================

  if (isAdminPage) {
    return (
      <nav className="admin-navbar">

        <div className="admin-left">

          <FaBars className="menu-icon" />

          <div>

            <h2>Admin Dashboard</h2>

            <p>{today}</p>

          </div>

        </div>

        <div className="admin-right">

          <div
            className="notification"
            onClick={() =>
              setShowNotification(!showNotification)
            }
          >
            <FaBell className="bell" />

            <span className="badge">3</span>

            {showNotification && (

              <div className="notification-box">

                <h4>Notifications</h4>

                <p>🩸 New Emergency Blood Request</p>

                <p>👥 12 New Donors Registered</p>

                <p>🏥 Hospital Registration Pending</p>

              </div>

            )}

          </div>

          <FaUserCircle className="admin-icon" />

          <span className="admin-name">
            Admin
          </span>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </nav>
    );
  }

  // ===========================
  // NORMAL WEBSITE NAVBAR
  // ===========================

  return (

    <nav className="navbar">

      <div className="logo">
        🩸 JEEVANLINK
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link to="/donor/login">Donor</Link>
        </li>

        <li>
          <Link to="/hospital/login">Hospital</Link>
        </li>

        <li>
          <Link to="/admin/login">Admin</Link>
        </li>

      </ul>

      <div className="nav-buttons">

        <Link to="/donor/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

        <Link to="/donor/register">
          <button className="register-btn">
            Register
          </button>
        </Link>

      </div>

    </nav>

  );
};

export default Navbar;