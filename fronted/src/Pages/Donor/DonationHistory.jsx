import React from "react";
import "./Donor.css";

const DonationHistory = () => {

  const donationHistory = [
    {
      id: 1,
      hospital: "Ruby Hall Clinic",
      bloodGroup: "O+",
      date: "12-05-2026",
      units: 1,
      status: "Completed",
    },
    {
      id: 2,
      hospital: "Sahyadri Hospital",
      bloodGroup: "O+",
      date: "18-03-2026",
      units: 1,
      status: "Completed",
    },
    {
      id: 3,
      hospital: "City Hospital",
      bloodGroup: "O+",
      date: "10-01-2026",
      units: 1,
      status: "Pending",
    },
  ];

  return (
    <div className="history-container">

      <div className="history-card">

        <h2>Donation History</h2>

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Hospital</th>
              <th>Blood Group</th>
              <th>Date</th>
              <th>Units</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {donationHistory.map((item) => (

              <tr key={item.id}>

                <td>{item.id}</td>

                <td>{item.hospital}</td>

                <td>{item.bloodGroup}</td>

                <td>{item.date}</td>

                <td>{item.units}</td>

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

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default DonationHistory;