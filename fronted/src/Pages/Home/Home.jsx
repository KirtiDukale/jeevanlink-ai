import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import "./Home.css";

const Home = () => {

  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <h1>JEEVANLINK</h1>

          <h2>
            AI Powered Emergency Blood & Help Response System
          </h2>

          <p>
            Connecting Hospitals, Blood Donors and Patients
            through a fast, smart and reliable emergency blood
            management platform.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/donor/register")}
            >
              Become a Donor
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/hospital/login")}
            >
              Emergency Request
            </button>

          </div>

        </div>

      </section>

      {/* Features Section */}

      <section className="features">

        <h2>Why Choose JEEVANLINK?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🩸 Blood Donation</h3>
            <p>
              Register as a blood donor and save lives.
            </p>
          </div>

          <div className="feature-card">
            <h3>🏥 Hospital Portal</h3>
            <p>
              Hospitals can create emergency requests instantly.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤖 AI Matching</h3>
            <p>
              Smart donor matching based on blood group and eligibility.
            </p>
          </div>

          <div className="feature-card">
            <h3>📧 Instant Alerts</h3>
            <p>
              Notify eligible donors quickly using notifications.
            </p>
          </div>

          <div className="feature-card">
            <h3>📜 Certificates</h3>
            <p>
              Generate digital blood donation certificates.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Live Dashboard</h3>
            <p>
              Track donations, requests and donor activity.
            </p>
          </div>

        </div>

      </section>

    </>
  );
};

export default Home;