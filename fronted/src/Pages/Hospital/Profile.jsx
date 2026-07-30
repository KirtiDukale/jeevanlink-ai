import { useEffect, useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import {
  getHospitalProfile,
  updateHospitalProfile,
} from "../../services/hospitalService";
import "./hospital.css";

function Profile() {
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    hospital_name: "",
    registration_number: "",
    email: "",
    mobile: "",
    address: "",
    city: "",
    license: "",
    status: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getHospitalProfile();

      setProfile({
        hospital_name: data.hospital_name || "",
        registration_number: data.registration_number || "",
        email: data.email || "",
        mobile: data.mobile || "",
        address: data.address || "",
        city: data.city || "",
        license: data.license || "",
        status: data.status || "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateHospitalProfile({
        hospital_name: profile.hospital_name,
        mobile: profile.mobile,
        address: profile.address,
        city: profile.city,
      });

      alert("Profile Updated Successfully");
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.detail ||
          "Profile Update Failed"
      );
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="dashboard-container">

      <Sidebar role="hospital" />

      <div className="dashboard-content">

        <div className="profile-card">

          <h2>🏥 Hospital Profile</h2>

          <form onSubmit={handleSubmit}>

            <label>Hospital Name</label>
            <input
              type="text"
              name="hospital_name"
              value={profile.hospital_name}
              onChange={handleChange}
            />

            <label>Registration Number</label>
            <input
              type="text"
              value={profile.registration_number}
              disabled
            />

            <label>Email</label>
            <input
              type="email"
              value={profile.email}
              disabled
            />

            <label>Mobile</label>
            <input
              type="text"
              name="mobile"
              value={profile.mobile}
              onChange={handleChange}
            />

            <label>Address</label>
            <textarea
              name="address"
              value={profile.address}
              onChange={handleChange}
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              value={profile.city}
              onChange={handleChange}
            />

            <label>License</label>
            <input
              type="text"
              value={profile.license}
              disabled
            />

            <label>Status</label>
            <input
              type="text"
              value={profile.status}
              disabled
            />

            <button type="submit" className="save-btn">
              Save Changes
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Profile;