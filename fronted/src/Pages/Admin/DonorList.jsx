import { useEffect, useState } from "react";
import "./admin.css";

import Navbar from "../../Components/Navbar/Navbar";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Loader from "../../Components/Loader/Loader";

import { getDonors } from "../../services/adminService";

function DonorList() {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    loadDonors();
  }, []);

  const loadDonors = async () => {

    try {

      setLoading(true);

      const data = await getDonors();

      setDonors(data);

    } catch (err) {

      console.error(err);

      setError("Failed to load donors.");

    } finally {

      setLoading(false);

    }

  };

  const handleView = (donor) => {

    alert(
`Name : ${donor.name}

Email : ${donor.email}

Mobile : ${donor.mobile}

Blood Group : ${donor.blood_group}

City : ${donor.city}

Status : ${donor.status}`
    );

  };

  const deleteDonor = () => {

    alert("Delete API is not available in backend.");

  };

  const filteredDonors = donors.filter((donor) => {

    const name = donor.name?.toLowerCase() || "";
    const city = donor.city?.toLowerCase() || "";
    const blood = donor.blood_group?.toLowerCase() || "";

    return (
      name.includes(search.toLowerCase()) ||
      city.includes(search.toLowerCase()) ||
      blood.includes(search.toLowerCase())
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
              Donor List
            </h1>

            <p>
              Total Donors : {filteredDonors.length}
            </p>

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
                <th>Blood Group</th>
                <th>City</th>
                <th>Mobile</th>
                <th>Status</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {filteredDonors.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    style={{ textAlign: "center" }}
                  >
                    No Donors Found
                  </td>

                </tr>

              ) : (

                filteredDonors.map((donor) => (

                  <tr key={donor.id}>

                    <td>{donor.id}</td>

                    <td>{donor.name}</td>

                    <td>

                      <span className="blood-badge">

                        {donor.blood_group}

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

                      <button
                        className="approve-btn"
                        onClick={() => handleView(donor)}
                      >
                        View
                      </button>

                      <button
                        className="reject-btn"
                        onClick={deleteDonor}
                      >
                        Delete
                      </button>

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

export default DonorList;