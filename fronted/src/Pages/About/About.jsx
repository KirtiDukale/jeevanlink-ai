import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About JEEVANLINK</h1>
        <p>
          AI-Powered Emergency Blood & Help Response System
        </p>
      </section>

      {/* About Project */}
      <section className="about-section">

        <h2>Who We Are</h2>

        <p>
          JEEVANLINK is a smart blood donation platform developed to connect
          hospitals and blood donors during emergencies. Our goal is to reduce
          the time required to find blood donors and save more lives using
          technology.
        </p>

      </section>

      {/* Mission */}
      <section className="about-section">

        <h2>Our Mission</h2>

        <p>
          To provide a fast, reliable and intelligent blood donation management
          system that helps hospitals find eligible blood donors within minutes.
        </p>

      </section>

      {/* Vision */}
      <section className="about-section">

        <h2>Our Vision</h2>

        <p>
          We believe that no patient should lose their life because of blood
          shortage. Our vision is to create a nationwide donor network using AI.
        </p>

      </section>

      {/* Features */}
      <section className="about-section">

        <h2>Key Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>Blood Donor Management</h3>
            <p>Manage donor registration and profile.</p>
          </div>

          <div className="feature-card">
            <h3>Emergency Requests</h3>
            <p>Hospitals can instantly request blood.</p>
          </div>

          <div className="feature-card">
            <h3>AI Donor Matching</h3>
            <p>Find the most suitable donors automatically.</p>
          </div>

          <div className="feature-card">
            <h3>Donation History</h3>
            <p>Track complete donation records.</p>
          </div>

          <div className="feature-card">
            <h3>Digital Certificates</h3>
            <p>Generate donation certificates.</p>
          </div>

          <div className="feature-card">
            <h3>Admin Dashboard</h3>
            <p>Monitor hospitals, donors and requests.</p>
          </div>

        </div>

      </section>

      {/* Team */}
      <section className="about-section">

        <h2>Our Team</h2>

        <p>
          This project is developed by a team of Computer Engineering students
          as an internship project using React, FastAPI and MySQL.
        </p>

      </section>

    </div>
  );
};

export default About;