import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHospitalDashboard } from "../../services/hospitalService";
import "./hospital.css";

function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    hospital_name: "",
    status: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {

      const data = await getHospitalDashboard();
      setDashboard(data);

    } catch (error) {

      console.error(error);
      alert("Failed to load Hospital Dashboard");

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "40px" }}>Loading...</h2>;
  }

  return (

    <div className="dashboard-container">

      <div className="dashboard-content">

        <h1 className="dashboard-title">
          🏥 Hospital Dashboard
        </h1>

        <h3 className="welcome-text">
          Welcome, {dashboard.hospital_name} 👋
        </h3>

        {/* Status */}

        <div className="status-card">

          <h2>{dashboard.status}</h2>

          <p>Hospital Status</p>

        </div>

        {/* Quick Actions */}

        <h2 className="section-title">
          Quick Actions
        </h2>

        <div className="action-grid">

          {/* HOME */}

          <div
            className="action-card blue"
            onClick={() => navigate("/")}
          >
            <div className="icon">🏠</div>

            <h3>Home</h3>

            <p>Go To Home Page</p>

          </div>

          {/* CREATE REQUEST */}

          <div
            className="action-card red"
            onClick={() => navigate("/hospital/request")}
          >
            <div className="icon">🩸</div>

            <h3>Create Request</h3>

            <p>Create Blood Request</p>

          </div>

          {/* HISTORY */}

          <div
            className="action-card orange"
            onClick={() => navigate("/hospital/history")}
          >
            <div className="icon">📜</div>

            <h3>Request History</h3>

            <p>View All Requests</p>

          </div>

          {/* DONORS */}

          <div
            className="action-card green"
            onClick={() => navigate("/hospital/assigned")}
          >
            <div className="icon">👥</div>

            <h3>Assigned Donors</h3>

            <p>Assigned Donor List</p>

          </div>

          {/* PROFILE */}

          <div
            className="action-card purple"
            onClick={() => navigate("/hospital/profile")}
          >
            <div className="icon">🏥</div>

            <h3>Hospital Profile</h3>

            <p>View & Update Profile</p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;