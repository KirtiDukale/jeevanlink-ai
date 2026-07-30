import React, { useEffect, useState } from "react";
import { getLifeCredits } from "../../services/donorService";
import "./Donor.css";

const LifeCredits = () => {

  const [creditsData, setCreditsData] = useState({
    credits: 0,
    badge: "Bronze",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLifeCredits();
  }, []);

  const fetchLifeCredits = async () => {

    try {

      const data = await getLifeCredits();

      setCreditsData({
        credits: data.credits || data.life_credits || 0,
        badge: data.badge || "Bronze",
      });

    } catch (error) {

      console.error(error);

      // Alert काढला आहे

      setCreditsData({
        credits: 0,
        badge: "Bronze",
      });

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="credits-container">
        <h2 style={{ textAlign: "center" }}>
          Loading...
        </h2>
      </div>
    );

  }

  return (

    <div className="credits-container">

      <div className="credits-card">

        <h2>Life Credits</h2>

        <div className="credits-grid">

          <div className="credit-box">

            <h3>Life Credits</h3>

            <p>{creditsData.credits}</p>

          </div>

          <div className="credit-box">

            <h3>Current Badge</h3>

            <p>{creditsData.badge}</p>

          </div>

        </div>

        <div className="thank-you">
          ❤️ Thank you for saving lives through blood donation!
        </div>

      </div>

    </div>

  );

};

export default LifeCredits;