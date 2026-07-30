import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Loader from "../../Components/Loader/Loader";

import { getHospitals } from "../../services/adminService";

function HospitalList() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    loadHospitals();
  }, []);

  const loadHospitals = async () => {
    try {
      setLoading(true);

      const data = await getHospitals();

      setHospitals(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load hospitals.");
    } finally {
      setLoading(false);
    }
  };

  const filteredHospitals = hospitals.filter((hospital) => {
    return (
      (hospital.hospital_name || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (hospital.address || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });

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

            <p>Total Hospitals : {filteredHospitals.length}</p>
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
                <th>Email</th>
                <th>Mobile</th>
                <th>Address</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredHospitals.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No Hospitals Found
                  </td>
                </tr>
              ) : (
                filteredHospitals.map((hospital) => (
                  <tr key={hospital.id}>
                    <td>{hospital.id}</td>

                    <td>{hospital.hospital_name}</td>

                    <td>{hospital.email}</td>

                    <td>{hospital.mobile}</td>

                    <td>{hospital.address}</td>

                    <td>
                      <span
                        className={
                          hospital.status === "Approved"
                            ? "approved"
                            : hospital.status === "Rejected"
                            ? "rejected"
                            : "pending"
                        }
                      >
                        {hospital.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default HospitalList;