import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [showNotification, setShowNotification] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isLoggedIn = !!token;

  const isAdminPage = location.pathname.startsWith("/admin");
  const isDonorPage = location.pathname.startsWith("/donor");

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("hospitalToken");
    localStorage.removeItem("adminToken");

    navigate("/");

  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  /* ==========================
     ADMIN NAVBAR
  ========================== */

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
                <p>👥 New Donors Registered</p>
                <p>🏥 Hospital Registration Pending</p>

              </div>

            )}

          </div>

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

  /* ==========================
     WEBSITE NAVBAR
  ========================== */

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
          <Link to="/donor/dashboard">
            Donor
          </Link>
        </li>

        <li>
          <Link to="/hospital/register">
            Hospital
          </Link>
        </li>

        <li>
          <Link to="/admin/login">
            Admin
          </Link>
        </li>

      </ul>

      <div className="nav-buttons">

        {/* Donor Dashboard वर कोणतेही Login/Register/Logout दाखवू नको */}

        {isDonorPage ? null : !isLoggedIn ? (

          <>

            <Link to="/hospital/login">
              <button className="login-btn">
                Login
              </button>
            </Link>

            <Link to="/hospital/register">
              <button className="register-btn">
                Register
              </button>
            </Link>

          </>

        ) : (

          <>

            {role === "hospital" && (

              <Link
                to="/hospital/profile"
                className="profile-link"
              >

                <FaUserCircle
                  className="profile-icon"
                  size={28}
                />

              </Link>

            )}

            {role !== "donor" && (

              <button
                className="logout-btn"
                onClick={logout}
              >
                Logout
              </button>

            )}

          </>

        )}

      </div>

    </nav>

  );

};

export default Navbar;