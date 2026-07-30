import React, { useEffect, useState } from "react";
import {
  getDonorProfile,
  updateDonorProfile,
} from "../../services/donorService";
import "./Donor.css";

const Profile = () => {

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    working_address: "",
    area: "",
    city: "",
    pincode: "",
    blood_group: "",
    age: "",
    weight: "",
    disease: "",
    status: "",
    is_available: false,
    last_donation_date: "",
    created_at: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {

    try {

      const data = await getDonorProfile();

      setProfile({
        name: data.name || "",
        email: data.email || "",
        mobile: data.mobile || "",
        address: data.address || "",
        working_address: data.working_address || "",
        area: data.area || "",
        city: data.city || "",
        pincode: data.pincode || "",
        blood_group: data.blood_group || "",
        age: data.age || "",
        weight: data.weight || "",
        disease: data.disease || "",
        status: data.status || "",
        is_available: data.is_available ?? false,
        last_donation_date: data.last_donation_date || "",
        created_at: data.created_at || "",
      });

    } catch (error) {

      console.error(error);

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

      await updateDonorProfile({

        name: profile.name,
        mobile: profile.mobile,
        address: profile.address,
        working_address: profile.working_address,
        city: profile.city,
        pincode: profile.pincode,
        blood_group: profile.blood_group,
        age: Number(profile.age),
        weight: Number(profile.weight),
        disease: profile.disease,

      });

      alert("Profile Updated Successfully");

    } catch (error) {

      console.error(error);

      alert("Profile Update Failed");

    }

  };

  if (loading) {

    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        Loading...
      </h2>
    );

  }

  return (

    <div className="profile-container">

      <div className="profile-card">

        <h2>My Profile</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={profile.name}
            onChange={handleChange}
          />

          <input
            type="email"
            value={profile.email}
            disabled
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile"
            value={profile.mobile}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={profile.address}
            onChange={handleChange}
          />

          <input
            type="text"
            name="working_address"
            placeholder="Working Address"
            value={profile.working_address}
            onChange={handleChange}
          />

          {/* Area (Read Only) */}

          <input
            type="text"
            value={profile.area}
            placeholder="Area"
            disabled
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={profile.city}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={profile.pincode}
            onChange={handleChange}
          />

          <input
            type="text"
            name="blood_group"
            placeholder="Blood Group"
            value={profile.blood_group}
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={profile.age}
            onChange={handleChange}
          />

          <input
            type="number"
            name="weight"
            placeholder="Weight"
            value={profile.weight}
            onChange={handleChange}
          />

          <input
            type="text"
            name="disease"
            placeholder="Disease"
            value={profile.disease}
            onChange={handleChange}
          />

          {/* Status */}

          <input
            type="text"
            value={profile.status}
            disabled
          />

          {/* Availability */}

          <input
            type="text"
            value={
              profile.is_available
                ? "Available"
                : "Unavailable"
            }
            disabled
          />

          {/* Last Donation */}

          <input
            type="text"
            value={
              profile.last_donation_date
                ? new Date(
                    profile.last_donation_date
                  ).toLocaleDateString()
                : "No Donation Yet"
            }
            disabled
          />

          {/* Registered Date */}

          <input
            type="text"
            value={
              profile.created_at
                ? new Date(
                    profile.created_at
                  ).toLocaleDateString()
                : "-"
            }
            disabled
          />

          <button type="submit">
            Save Changes
          </button>

        </form>

      </div>

    </div>

  );

};

export default Profile;