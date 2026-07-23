import React, { useState } from "react";
import "./Donor.css";

const Profile = () => {

  const [profile, setProfile] = useState({
    fullName: "Shravani Kumbhar",
    age: 20,
    gender: "Female",
    bloodGroup: "O+",
    weight: 55,
    phone: "9876543210",
    email: "shravani@gmail.com",
    city: "Pune",
    address: "Wagholi, Pune",
    availability: "Available",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(profile);

    alert("Profile Updated Successfully");
  };

  return (
    <div className="profile-container">

      <div className="profile-card">

        <h2>My Profile</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            value={profile.fullName}
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            value={profile.age}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={profile.gender}
            onChange={handleChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="bloodGroup"
            value={profile.bloodGroup}
            onChange={handleChange}
          />

          <input
            type="number"
            name="weight"
            value={profile.weight}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            value={profile.city}
            onChange={handleChange}
          />

          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
          ></textarea>

          <select
            name="availability"
            value={profile.availability}
            onChange={handleChange}
          >
            <option>Available</option>
            <option>Not Available</option>
          </select>

          <button type="submit">
            Save Changes
          </button>

        </form>

      </div>

    </div>
  );
};

export default Profile;