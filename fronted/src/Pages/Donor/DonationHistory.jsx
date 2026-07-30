import React, { useEffect, useState } from "react";
import { getDonationHistory } from "../../services/donorService";
import "./Donor.css";

const DonationHistory = () => {

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {

    try {

      const data = await getDonationHistory();

      setHistory(Array.isArray(data) ? data : []);

    } catch (error) {

      console.error(error);

      // Alert काढला आहे

      setHistory([]);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="history-container">
        <h2>Loading...</h2>
      </div>
    );

  }

  return (

    <div className="history-container">

      <div className="history-card">

        <h2>Donation History</h2>

        <table>

          <thead>

            <tr>

              <th>ID</th>
              <th>Donation Date</th>
              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {history.length === 0 ? (

              <tr>

                <td
                  colSpan="3"
                  style={{ textAlign: "center" }}
                >
                  No Donation History Found
                </td>

              </tr>

            ) : (

              history.map((item) => (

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

                    <span
                      className={
                        item.status === "Completed"
                          ? "completed"
                          : "pending"
                      }
                    >
                      {item.status}
                    </span>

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

export default DonationHistory;