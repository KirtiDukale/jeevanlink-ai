import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Card from "../../Components/Card/Card";
import Loader from "../../Components/Loader/Loader";

import { getDashboard } from "../../services/adminService";

function Dashboard() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    donors: 0,
    hospitals: 0,
    requests: 0,
    completed: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const data = await getDashboard();

      setStats({
        donors: data.total_donors,
        hospitals: data.total_hospitals,
        requests: data.total_emergency_requests,
        completed: 0,
      });

    } catch (err) {

      console.error(err);
      setError("Failed to load dashboard");

    } finally {

      setLoading(false);

    }
  };

  if (loading) return <Loader />;

  if (error) return <h2>{error}</h2>;

  return (

    <div className="admin-layout">

      <Sidebar role="admin" />

      <div className="admin-content">

        <Navbar />

        <h1 className="dashboard-title">
          Dashboard
        </h1>

        <div className="card-container">

          <Card
            title="Total Donors"
            number={stats.donors}
            color="#2196f3"
            icon="👥"
            subtitle="Registered Donors"
          />

          <Card
            title="Hospitals"
            number={stats.hospitals}
            color="#4caf50"
            icon="🏥"
            subtitle="Registered Hospitals"
          />

          <Card
            title="Emergency Requests"
            number={stats.requests}
            color="#ff9800"
            icon="🩸"
            subtitle="Total Emergency Requests"
          />

          <Card
            title="Completed Donations"
            number={stats.completed}
            color="#c62828"
            icon="✅"
            subtitle="Successful Donations"
          />

        </div>

        <div className="dashboard-bottom">

          {/* Recent Activity */}

          <div className="activity-card">

            <h2>📋 Recent Activity</h2>

            <div className="activity-list">

              <div className="activity-item">
                <span className="activity-icon">🩸</span>
                <div>
                  <h4>Emergency Blood Request</h4>
                  <p>Latest Activity</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-icon">🏥</span>
                <div>
                  <h4>Hospital Registration</h4>
                  <p>Latest Activity</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-icon">👤</span>
                <div>
                  <h4>New Donor Joined</h4>
                  <p>Latest Activity</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-icon">✅</span>
                <div>
                  <h4>Donation Completed</h4>
                  <p>Latest Activity</p>
                </div>
              </div>

            </div>

          </div>

          {/* Summary */}

          <div className="summary-card">

            <h2>📊 Today's Summary</h2>

            <div className="summary-grid">

              <div className="summary-box">
                <h3>🩸</h3>
                <h1>{stats.requests}</h1>
                <p>Requests</p>
              </div>

              <div className="summary-box">
                <h3>👤</h3>
                <h1>{stats.donors}</h1>
                <p>Donors</p>
              </div>

              <div className="summary-box">
                <h3>🏥</h3>
                <h1>{stats.hospitals}</h1>
                <p>Hospitals</p>
              </div>

              <div className="summary-box">
                <h3>✅</h3>
                <h1>{stats.completed}</h1>
                <p>Completed</p>
              </div>

            </div>

          </div>

        </div>

        {/* Quick Buttons */}

        <div className="quick-actions">

          <div className="quick-grid">

            <button
              className="quick-btn add-donor"
              onClick={() => navigate("/donor/register")}
            >
              👤 Add Donor
            </button>

            <button
              className="quick-btn report"
              onClick={() => navigate("/admin/reports")}
            >
              📄 Generate Report
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;