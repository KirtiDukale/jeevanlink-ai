import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaTachometerAlt,
  FaUser,
  FaHistory,
  FaAward,
  FaCertificate,
  FaHospital,
  FaClipboardList,
  FaUsers,
  FaCheckCircle,
  FaChartBar,
  FaSignOutAlt,
  FaTint,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar({ role }) {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("adminToken");
    localStorage.removeItem("hospitalToken");
    localStorage.removeItem("isLoggedIn");

    if (role === "admin") {
      navigate("/admin/login");
    }
    else if (role === "hospital") {
      navigate("/hospital/login");
    }
    else {
      navigate("/donor/login");
    }

  };

  return (

    <div className="sidebar">

      <div className="sidebar-header">

        <FaTint className="sidebar-logo-icon" />

        <h2>JEEVANLINK</h2>

        <p>
          {role === "admin"
            ? "Admin Panel"
            : role === "hospital"
            ? "Hospital Panel"
            : "Donor Panel"}
        </p>

      </div>

      <ul>

        <li>
          <NavLink to="/">
            <FaHome />
            <span>Home</span>
          </NavLink>
        </li>

        {role === "donor" && (
          <>
            <li>
              <NavLink to="/donor/dashboard">
                <FaTachometerAlt />
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/donor/profile">
                <FaUser />
                <span>Profile</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/donor/history">
                <FaHistory />
                <span>Donation History</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/donor/lifecredits">
                <FaAward />
                <span>Life Credits</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/donor/certificate">
                <FaCertificate />
                <span>Certificate</span>
              </NavLink>
            </li>
          </>
        )}

        {role === "hospital" && (
          <>
            <li>
              <NavLink to="/hospital/dashboard">
                <FaTachometerAlt />
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/hospital/request">
                <FaClipboardList />
                <span>Create Request</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/hospital/history">
                <FaHistory />
                <span>Request History</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/hospital/assigned">
                <FaUsers />
                <span>Assigned Donors</span>
              </NavLink>
            </li>
          </>
        )}

        {role === "admin" && (
          <>
            <li>
              <NavLink to="/admin/dashboard">
                <FaTachometerAlt />
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/verify">
                <FaCheckCircle />
                <span>Verify Hospitals</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/donors">
                <FaUsers />
                <span>Donor List</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/hospitals">
                <FaHospital />
                <span>Hospital List</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/reports">
                <FaChartBar />
                <span>Reports</span>
              </NavLink>
            </li>
          </>
        )}

      </ul>

      <button className="sidebar-logout" onClick={logout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </button>

    </div>

  );
}

export default Sidebar;