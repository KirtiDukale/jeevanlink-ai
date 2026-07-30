import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getDonorProfile,
  getDonationHistory,
  getLifeCredits,
} from "../../services/donorService";
import "./Donor.css";

const Dashboard = () => {

  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "Donor",
    blood_group: "-",
  });

  const [history, setHistory] = useState([]);

  const [credits, setCredits] = useState({
    credits: 0,
    badge: "Bronze",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {

    try {

      const [profileData, historyData, creditsData] =
        await Promise.all([
          getDonorProfile(),
          getDonationHistory(),
          getLifeCredits(),
        ]);

      setProfile({
        name: profileData?.name || "Donor",
        blood_group: profileData?.blood_group || "-",
      });

      setHistory(Array.isArray(historyData) ? historyData : []);

      setCredits({
        credits:
          creditsData?.credits ||
          creditsData?.life_credits ||
          0,
        badge:
          creditsData?.badge ||
          "Bronze",
      });

    } catch (error) {

      console.error(error);

      setProfile({
        name: "Donor",
        blood_group: "-",
      });

      setHistory([]);

      setCredits({
        credits: 0,
        badge: "Bronze",
      });

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        <h2>Loading Dashboard...</h2>
      </div>
    );

  }

  return (

    <div className="dashboard">

      <h1>
        Welcome, {profile.name}
      </h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Blood Group</h3>
          <p>{profile.blood_group}</p>
        </div>

        <div className="card">
          <h3>Total Donations</h3>
          <p>{history.length}</p>
        </div>

        <div className="card">
          <h3>Life Credits</h3>
          <p>{credits.credits}</p>
        </div>

        <div className="card">
          <h3>Current Badge</h3>
          <p>{credits.badge}</p>
        </div>

      </div>

      <div className="quick-actions">

        <button
          onClick={() => navigate("/donor/profile")}
        >
          My Profile
        </button>

        <button
          onClick={() => navigate("/donor/history")}
        >
          Donation History
        </button>

        <button
          onClick={() => navigate("/donor/lifecredits")}
        >
          Life Credits
        </button>

        <button
          onClick={() => navigate("/donor/certificate")}
        >
          Certificate
        </button>

      </div>

      <div className="request-box">

        <h2>
          Recent Donation History
        </h2>

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {history.length === 0 ? (

              <tr>
                <td colSpan="3">
                  No Donation History
                </td>
              </tr>

            ) : (

              history.slice(0, 5).map((item) => (

                <tr key={item.id}>

                  <td>{item.id}</td>

                  <td>
                    {item.donation_date
                      ? new Date(
                          item.donation_date
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    {item.status}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default Dashboard;