import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Loader from "../../Components/Loader/Loader";

function HospitalList() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [hospitals, setHospitals] = useState([]);

    useEffect(() => {

        setLoading(true);

        setTimeout(() => {

            setHospitals([

                {
                    id: 1,
                    name: "Ruby Hall Clinic",
                    city: "Pune",
                    email: "ruby@gmail.com",
                    status: "Approved",
                },

                {
                    id: 2,
                    name: "Apollo Hospital",
                    city: "Mumbai",
                    email: "apollo@gmail.com",
                    status: "Pending",
                },

                {
                    id: 3,
                    name: "Sahyadri Hospital",
                    city: "Nashik",
                    email: "sahyadri@gmail.com",
                    status: "Approved",
                }

            ]);

            setLoading(false);

        }, 500);

    }, []);

    const filteredHospitals = hospitals.filter((hospital) =>
        hospital.name.toLowerCase().includes(search.toLowerCase()) ||
        hospital.city.toLowerCase().includes(search.toLowerCase())
    );

    const deleteHospital = (id) => {
        setHospitals(
            hospitals.filter((hospital) => hospital.id !== id)
        );
    };

    if (loading) return <Loader />;

    if (error) return <h2>{error}</h2>;

    return (

        <div className="admin-layout">

            <Sidebar role="admin" />

            <div className="admin-content">

                <Navbar />

                <div className="page-header">

                    <div>

                        <h1 className="page-title">
                            Hospital List
                        </h1>

                        <p>
                            Total Hospitals : {filteredHospitals.length}
                        </p>

                    </div>

                    <input
                        type="text"
                        className="search-box"
                        placeholder="Search Hospital..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="table-container">

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Hospital</th>
                                <th>City</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredHospitals.map((hospital) => (

                                <tr key={hospital.id}>

                                    <td>{hospital.id}</td>

                                    <td>{hospital.name}</td>

                                    <td>{hospital.city}</td>

                                    <td>{hospital.email}</td>

                                    <td>

                                        <span
                                            className={
                                                hospital.status === "Approved"
                                                    ? "approved"
                                                    : "pending"
                                            }
                                        >
                                            {hospital.status}
                                        </span>

                                    </td>

                                    <td>

                                        <button className="approve-btn">
                                            View
                                        </button>

                                        <button
                                            className="reject-btn"
                                            onClick={() => deleteHospital(hospital.id)}
                                        >
                                            Delete
                                        </button>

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

export default HospitalList;