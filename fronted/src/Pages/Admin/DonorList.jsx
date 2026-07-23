import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Loader from "../../Components/Loader/Loader";

function DonorList() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [donors, setDonors] = useState([]);

    useEffect(() => {

        setLoading(true);

        setTimeout(() => {

            setDonors([

                {
                    id: 1,
                    name: "Rahul Sharma",
                    bloodGroup: "A+",
                    city: "Pune",
                    mobile: "9876543210",
                    status: "Active"
                },

                {
                    id: 2,
                    name: "Ali Khan",
                    bloodGroup: "O+",
                    city: "Mumbai",
                    mobile: "9988776655",
                    status: "Active"
                },

                {
                    id: 3,
                    name: "Priya Patil",
                    bloodGroup: "B+",
                    city: "Nashik",
                    mobile: "9123456789",
                    status: "Inactive"
                }

            ]);

            setLoading(false);

        }, 500);

    }, []);

    const filteredDonors = donors.filter((donor) =>
        donor.name.toLowerCase().includes(search.toLowerCase()) ||
        donor.city.toLowerCase().includes(search.toLowerCase()) ||
        donor.bloodGroup.toLowerCase().includes(search.toLowerCase())
    );

    const deleteDonor = (id) => {
        setDonors(donors.filter((donor) => donor.id !== id));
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
                            Donor List
                        </h1>

                        <p>Total Donors : {filteredDonors.length}</p>

                    </div>

                    <input
                        type="text"
                        placeholder="Search Donor..."
                        className="search-box"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="table-container">

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>Blood</th>
                                <th>City</th>
                                <th>Mobile</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredDonors.map((donor) => (

                                <tr key={donor.id}>

                                    <td>{donor.id}</td>

                                    <td>{donor.name}</td>

                                    <td>
                                        <span className="blood-badge">
                                            {donor.bloodGroup}
                                        </span>
                                    </td>

                                    <td>{donor.city}</td>

                                    <td>{donor.mobile}</td>

                                    <td>

                                        <span
                                            className={
                                                donor.status === "Active"
                                                    ? "approved"
                                                    : "rejected"
                                            }
                                        >
                                            {donor.status}
                                        </span>

                                    </td>

                                    <td>

                                        <button className="approve-btn">
                                            View
                                        </button>

                                        <button
                                            className="reject-btn"
                                            onClick={() => deleteDonor(donor.id)}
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

export default DonorList;