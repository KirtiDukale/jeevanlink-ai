import React from "react";
import "./Donor.css";

const LifeCredits = () => {

  const donor = {
    totalDonations: 12,
    lifeCredits: 120,
    badge: "Gold Donor",
    nextBadge: "Platinum Donor",
    donationsNeeded: 3,
  };

  return (
    <div className="credits-container">

      <div className="credits-card">

        <h2>Life Credits</h2>

        <div className="credits-grid">

          <div className="credit-box">
            <h3>Total Donations</h3>
            <p>{donor.totalDonations}</p>
          </div>

          <div className="credit-box">
            <h3>Life Credits</h3>
            <p>{donor.lifeCredits}</p>
          </div>

          <div className="credit-box">
            <h3>Current Badge</h3>
            <p>{donor.badge}</p>
          </div>

        </div>

        <div className="progress-section">

          <h3>Next Badge</h3>

          <p>{donor.nextBadge}</p>

          <progress value="12" max="15"></progress>

          <p>
            {donor.donationsNeeded} more donations required
          </p>

        </div>

        <div className="thank-you">

          ❤️ Thank you for saving lives through blood donation!

        </div>

      </div>

    </div>
  );
};

export default LifeCredits;