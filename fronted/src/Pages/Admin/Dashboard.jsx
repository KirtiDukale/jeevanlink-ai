import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Card from "../../Components/Card/Card";
import Loader from "../../Components/Loader/Loader";

function Dashboard() {

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [stats, setStats] = useState({

        donors: 0,
        hospitals: 0,
        requests: 0,
        completed: 0

    });

    useEffect(() => {

        setLoading(true);

        try {

            setStats({

                donors: 1540,
                hospitals: 58,
                requests: 132,
                completed: 980

            });

        }

        catch {

            setError("Something Went Wrong");

        }

        finally {

            setLoading(false);

        }

    }, []);

    if (loading) return <Loader />;

    if (error) return <h2>{error}</h2>;

    return (

        <div className="admin-layout">

            <Sidebar role="admin" />
            <div className="admin-content">

                <Navbar />

                <h1 className="dashboard-title">
                    Dashboard
                </h1>

                {/* Cards */}

                <div className="card-container">

                    <Card
                        title="Total Donors"
                        number={stats.donors}
                        color="#2196f3"
                        icon="👥"
                        subtitle="Registered Donors"
                    />

                    <Card
                        title="Hospitals"
                        number={stats.hospitals}
                        color="#4caf50"
                        icon="🏥"
                        subtitle="Registered Hospitals"
                    />

                    <Card
                        title="Emergency Requests"
                        number={stats.requests}
                        color="#ff9800"
                        icon="🩸"
                        subtitle="Pending Requests"
                    />

                    <Card
                        title="Completed Donations"
                        number={stats.completed}
                        color="#c62828"
                        icon="✅"
                        subtitle="Successful Donations"
                    />

                </div>

                {/* Bottom Section */}

                <div className="dashboard-bottom">

                    {/* Recent Activity */}

                    <div className="activity-card">

                        <h2>📋 Recent Activity</h2>

                        <div className="activity-list">

                            <div className="activity-item">

                                <span className="activity-icon">🩸</span>

                                <div>

                                    <h4>Emergency Blood Request</h4>

                                    <p>2 Minutes Ago</p>

                                </div>

                            </div>

                            <div className="activity-item">

                                <span className="activity-icon">🏥</span>

                                <div>

                                    <h4>Hospital Registration</h4>

                                    <p>10 Minutes Ago</p>

                                </div>

                            </div>

                            <div className="activity-item">

                                <span className="activity-icon">👤</span>

                                <div>

                                    <h4>New Donor Joined</h4>

                                    <p>20 Minutes Ago</p>

                                </div>

                            </div>

                            <div className="activity-item">

                                <span className="activity-icon">✅</span>

                                <div>

                                    <h4>Donation Completed</h4>

                                    <p>1 Hour Ago</p>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Today's Summary */}

                    <div className="summary-card">

                        <h2>📊 Today's Summary</h2>

                        <div className="summary-grid">

                            <div className="summary-box">

                                <h3>🩸</h3>

                                <h1>12</h1>

                                <p>Requests</p>

                            </div>

                            <div className="summary-box">

                                <h3>👤</h3>

                                <h1>15</h1>

                                <p>New Donors</p>

                            </div>

                            <div className="summary-box">

                                <h3>🏥</h3>

                                <h1>2</h1>

                                <p>Hospitals</p>

                            </div>

                            <div className="summary-box">

                                <h3>✅</h3>

                                <h1>8</h1>

                                <p>Completed</p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Quick Actions */}

                <div className="quick-actions">

                    <h2>⚡ Quick Actions</h2>

                    <div className="quick-grid">

                        <button className="quick-btn add-hospital">

                            🏥 Add Hospital

                        </button>

                        <button className="quick-btn add-donor">

                            👤 Add Donor

                        </button>

                        <button className="quick-btn emergency">

                            🩸 Emergency Request

                        </button>

                        <button className="quick-btn report">

                            📄 Generate Report

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;