import { useState } from "react";
import "./admin.css";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Navbar from "../../Components/Navbar/Navbar";

function Reports() {

    const [search, setSearch] = useState("");

    const reports = [

        {
            id: 1,
            donor: "Rahul Patil",
            blood: "O+",
            hospital: "Apollo Hospital",
            city: "Pune",
            date: "14 Jul 2026",
            status: "Completed"
        },

        {
            id: 2,
            donor: "Sneha More",
            blood: "A+",
            hospital: "Ruby Hall",
            city: "Pune",
            date: "13 Jul 2026",
            status: "Pending"
        },

        {
            id: 3,
            donor: "Amit Sharma",
            blood: "B+",
            hospital: "City Hospital",
            city: "Mumbai",
            date: "12 Jul 2026",
            status: "Completed"
        },

        {
            id: 4,
            donor: "Priya Joshi",
            blood: "AB+",
            hospital: "Lifeline Hospital",
            city: "Nagpur",
            date: "11 Jul 2026",
            status: "Completed"
        },

        {
            id: 5,
            donor: "Rohan Patil",
            blood: "O-",
            hospital: "Sahyadri Hospital",
            city: "Kolhapur",
            date: "10 Jul 2026",
            status: "Pending"
        }

    ];

    const filteredReports = reports.filter((item) =>
        item.donor.toLowerCase().includes(search.toLowerCase()) ||
        item.hospital.toLowerCase().includes(search.toLowerCase()) ||
        item.city.toLowerCase().includes(search.toLowerCase()) ||
        item.blood.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="admin-layout">

            <Sidebar role="admin" />

            <div className="admin-content">

                <Navbar />

                <div className="page-header">

                    <div>

                        <h1 className="page-title">
                            Reports
                        </h1>

                        <p>Total Reports : {filteredReports.length}</p>

                    </div>

                    <input
                        type="text"
                        className="search-box"
                        placeholder="Search Donor / Hospital / City..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                {/* Summary Cards */}

                <div className="card-container">

                    <div className="report-card">
                        <h3>Total Donations</h3>
                        <h1>980</h1>
                    </div>

                    <div className="report-card">
                        <h3>Pending Requests</h3>
                        <h1>32</h1>
                    </div>

                    <div className="report-card">
                        <h3>Hospitals</h3>
                        <h1>58</h1>
                    </div>

                    <div className="report-card">
                        <h3>Active Donors</h3>
                        <h1>1540</h1>
                    </div>

                </div>

                {/* Report Table */}

                <div className="table-container">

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

                                    <td>
                                        <span className="blood-badge">
                                            {item.blood}
                                        </span>
                                    </td>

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

                {/* Action Buttons */}

                <div
                    style={{
                        marginTop: "25px",
                        display: "flex",
                        gap: "15px"
                    }}
                >

                    <button className="approve-btn">
                        Download Report
                    </button>

                    <button
                        className="reject-btn"
                        onClick={() => window.print()}
                    >
                        Print Report
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Reports;