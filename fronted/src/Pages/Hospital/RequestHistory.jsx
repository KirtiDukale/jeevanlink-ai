import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import "./hospital.css";

function RequestHistory() {

  const requests = [
    {
      id: "REQ001",
      patient: "Rahul Patil",
      blood: "A+",
      units: 2,
      priority: "High",
      status: "Pending",
      date: "15-07-2026",
    },
    {
      id: "REQ002",
      patient: "Sneha Sharma",
      blood: "O-",
      units: 1,
      priority: "Medium",
      status: "Accepted",
      date: "14-07-2026",
    },
    {
      id: "REQ003",
      patient: "Amit Kumar",
      blood: "B+",
      units: 3,
      priority: "High",
      status: "Completed",
      date: "13-07-2026",
    },
    {
      id: "REQ004",
      patient: "Priya Singh",
      blood: "AB+",
      units: 2,
      priority: "Low",
      status: "Pending",
      date: "12-07-2026",
    },
  ];

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredRequests = requests.filter((item) => {

    const searchMatch =
      item.patient.toLowerCase().includes(search.toLowerCase()) ||
      item.blood.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || item.status === statusFilter;

    return searchMatch && statusMatch;
  });

  return (
    <div className="dashboard-container">

      <Sidebar role="hospital" />

      <div className="dashboard-content">

        <h1>Request History</h1>

        <div className="history-filter">

          <input
            type="text"
            placeholder="Search Patient or Blood Group"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Accepted</option>
            <option>Completed</option>
          </select>

        </div>

        <table className="history-table">

          <thead>

            <tr>
              <th>Request ID</th>
              <th>Patient</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Date</th>
            </tr>

          </thead>

          <tbody>

            {filteredRequests.map((item) => (

              <tr key={item.id}>

                <td>{item.id}</td>

                <td>{item.patient}</td>

                <td>{item.blood}</td>

                <td>{item.units}</td>

                <td>{item.priority}</td>

                <td>
                  <span className={`status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>

                <td>{item.date}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RequestHistory;