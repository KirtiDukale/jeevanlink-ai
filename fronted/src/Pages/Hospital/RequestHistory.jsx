import { useEffect, useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import api from "../../Services/api";
import "./hospital.css";

function RequestHistory() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const res = await api.get("/emergency/my-requests");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load request history.");
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = requests.filter((item) => {
    const patient = item.patient_name || "";
    const blood = item.blood_group || "";

    const searchMatch =
      patient.toLowerCase().includes(search.toLowerCase()) ||
      blood.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || item.status === statusFilter;

    return searchMatch && statusMatch;
  });

  if (loading) {
    return (
      <div className="dashboard-container">
        <Sidebar role="hospital" />
        <div className="dashboard-content">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar role="hospital" />

      <div className="dashboard-content">

        <h1>Request History</h1>

        <div className="history-filter">

          <input
            type="text"
            placeholder="Search Patient / Blood Group"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>OPEN</option>
            <option>COMPLETED</option>
          </select>

        </div>

        <table className="history-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Priority</th>
              <th>City</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No Requests Found
                </td>
              </tr>
            ) : (
              filteredRequests.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.patient_name}</td>
                  <td>{item.blood_group}</td>
                  <td>{item.units_required}</td>
                  <td>{item.priority}</td>
                  <td>{item.city}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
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
}

export default RequestHistory;