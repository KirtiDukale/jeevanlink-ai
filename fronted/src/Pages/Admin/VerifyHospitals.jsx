import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Loader from "../../Components/Loader/Loader";

function VerifyHospitals() {

  const [loading, setLoading] = useState(false);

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
          status: "Pending",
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
        },
      ]);

      setLoading(false);

    }, 600);

  }, []);

  const handleApprove = (id) => {
    setHospitals(
      hospitals.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Approved" }
          : hospital
      )
    );
  };

  const handleReject = (id) => {
    setHospitals(
      hospitals.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status: "Rejected" }
          : hospital
      )
    );
  };

  const filteredHospitals = hospitals.filter(
    (hospital) =>
      hospital.name.toLowerCase().includes(search.toLowerCase()) ||
      hospital.city.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;

  return (

    <div className="admin-layout">

      <Sidebar role="admin" />

      <div className="admin-content">

        <Navbar />

        <div className="page-header">

          <div>

            <h1 className="page-title">
              Verify Hospitals
            </h1>

            <p>Total Hospitals : {filteredHospitals.length}</p>

          </div>

          <input
            type="text"
            placeholder="Search Hospital..."
            className="search-box"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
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

              {filteredHospitals.map((hospital)=>(

                <tr key={hospital.id}>

                  <td>{hospital.id}</td>

                  <td>{hospital.name}</td>

                  <td>{hospital.city}</td>

                  <td>{hospital.email}</td>

                  <td>

                    <span
                      className={
                        hospital.status==="Approved"
                          ? "approved"
                          : hospital.status==="Rejected"
                          ? "rejected"
                          : "pending"
                      }
                    >
                      {hospital.status}
                    </span>

                  </td>

                  <td>

                <div className="action-buttons">

                  <button
                      className="approve-btn"
                      onClick={() => handleApprove(hospital.id)}
                  >
                  Accept
                  </button>

                  <button
                  className="reject-btn"
                  onClick={() => handleReject(hospital.id)}
                  >
                Reject
                </button>

            </div>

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

export default VerifyHospitals;