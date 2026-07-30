import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Loader from "../../Components/Loader/Loader";

import {
  getHospitals,
  approveHospital,
  rejectHospital,
} from "../../services/adminService";

function VerifyHospitals() {

  const [loading, setLoading] = useState(false);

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

    } catch (error) {

      console.error(error);

      alert("Failed to load hospitals.");

    } finally {

      setLoading(false);

    }

  };

  const handleApprove = async (id) => {

    try {

      await approveHospital(id);

      alert("Hospital Approved Successfully");

      loadHospitals();

    } catch (error) {

      console.error(error);

      alert("Approval Failed");

    }

  };

  const handleReject = async (id) => {

    try {

      await rejectHospital(id);

      alert("Hospital Rejected Successfully");

      loadHospitals();

    } catch (error) {

      console.error(error);

      alert("Reject Failed");

    }

  };

  const filteredHospitals = hospitals.filter((hospital) => {

    const hospitalName =
      hospital.hospital_name?.toLowerCase() || "";

    const city =
      hospital.city?.toLowerCase() || "";

    return (
      hospitalName.includes(search.toLowerCase()) ||
      city.includes(search.toLowerCase())
    );

  });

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

            <p>

              Total Hospitals : {filteredHospitals.length}

            </p>

          </div>

          <input
            type="text"
            placeholder="Search Hospital..."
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

                <th>Hospital</th>

                <th>Registration No.</th>

                <th>Email</th>

                <th>Mobile</th>

                <th>Status</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {filteredHospitals.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    style={{ textAlign: "center" }}
                  >

                    No Hospitals Found

                  </td>

                </tr>

              ) : (

                filteredHospitals.map((hospital) => (

                  <tr key={hospital.id}>

                    <td>{hospital.id}</td>

                    <td>{hospital.hospital_name}</td>

                    <td>{hospital.registration_number}</td>

                    <td>{hospital.email}</td>

                    <td>{hospital.mobile}</td>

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

                    <td>

                      <div className="action-buttons">

                        <button
                          className="approve-btn"
                          onClick={() =>
                            handleApprove(hospital.id)
                          }
                        >
                          Approve
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() =>
                            handleReject(hospital.id)
                          }
                        >
                          Reject
                        </button>

                      </div>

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

export default VerifyHospitals;