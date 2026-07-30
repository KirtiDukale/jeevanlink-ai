import { useEffect, useState } from "react";
import "./admin.css";

import Sidebar from "../../Components/Sidebar/Sidebar";
import Navbar from "../../Components/Navbar/Navbar";
import Loader from "../../Components/Loader/Loader";

import { getAnalytics } from "../../services/adminService";

function Reports() {

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [analytics, setAnalytics] = useState({
    completed_donations: 0,
    total_emergency_requests: 0,
    total_hospitals: 0,
    total_donors: 0,
  });

  const reports = [
    {
      id: 1,
      donor: "Rahul Patil",
      blood: "O+",
      hospital: "Apollo Hospital",
      city: "Pune",
      date: "14 Jul 2026",
      status: "Completed",
    },
    {
      id: 2,
      donor: "Sneha More",
      blood: "A+",
      hospital: "Ruby Hall",
      city: "Pune",
      date: "13 Jul 2026",
      status: "Pending",
    },
    {
      id: 3,
      donor: "Amit Sharma",
      blood: "B+",
      hospital: "City Hospital",
      city: "Mumbai",
      date: "12 Jul 2026",
      status: "Completed",
    },
    {
      id: 4,
      donor: "Priya Joshi",
      blood: "AB+",
      hospital: "Lifeline Hospital",
      city: "Nagpur",
      date: "11 Jul 2026",
      status: "Completed",
    },
    {
      id: 5,
      donor: "Rohan Patil",
      blood: "O-",
      hospital: "Sahyadri Hospital",
      city: "Kolhapur",
      date: "10 Jul 2026",
      status: "Pending",
    },
  ];

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);

      const data = await getAnalytics();

      setAnalytics(data);

    } catch (err) {

      console.error(err);
      alert("Failed to load analytics");

    } finally {

      setLoading(false);

    }
  };

  const filteredReports = reports.filter(
    (item) =>
      item.donor.toLowerCase().includes(search.toLowerCase()) ||
      item.blood.toLowerCase().includes(search.toLowerCase()) ||
      item.city.toLowerCase().includes(search.toLowerCase()) ||
      item.hospital.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="admin-layout">

      <Sidebar role="admin" />

      <div className="admin-content">

        <Navbar />

        <h1 className="page-title">
          Reports
        </h1>

        {/* Analytics Cards */}

        <div className="card-container">

          <div className="report-card">
            <h2>🩸 Total Donations</h2>
            <h1>{analytics.completed_donations}</h1>
          </div>

          <div className="report-card">
            <h2>🚨 Emergency Requests</h2>
            <h1>{analytics.total_emergency_requests}</h1>
          </div>

          <div className="report-card">
            <h2>🏥 Registered Hospitals</h2>
            <h1>{analytics.total_hospitals}</h1>
          </div>

          <div className="report-card">
            <h2>👥 Total Donors</h2>
            <h1>{analytics.total_donors}</h1>
          </div>

        </div>

        {/* Highlight Cards */}

        <div className="highlight-container">

          <div className="highlight-card">

            <h3>🏆 Top Performing Hospital</h3>

            <h2>Apollo Hospital</h2>

            <p>125 Successful Donations</p>

            <span>↑ 12% Growth This Month</span>

          </div>

          <div className="highlight-card">

            <h3>⭐ Most Active Blood Group</h3>

            <h2>O+</h2>

            <p>48% of Total Donations</p>

            <span>🔥 Highest Availability</span>

          </div>

        </div>

        {/* Search */}

        <input
          type="text"
          className="search-box"
          placeholder="Search by Donor / Blood Group / Hospital / City"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Report Table */}

        <div className="table-card">

          <h2>📋 Recent Reports</h2>

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Donor</th>
                <th>Blood</th>
                <th>Hospital</th>
                <th>City</th>
                <th>Date</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {filteredReports.map((item) => (

                <tr key={item.id}>

                  <td>{item.id}</td>
                  <td>{item.donor}</td>
                  <td>{item.blood}</td>
                  <td>{item.hospital}</td>
                  <td>{item.city}</td>
                  <td>{item.date}</td>

                  <td>
                    <span
                      className={
                        item.status === "Completed"
                          ? "approved"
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

    </div>
  );
}

export default Reports;