import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { donorRegister } from "../../services/auth";
import "./Donor.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    address: "",
    working_address: "",
    city: "",
    pincode: "",
    blood_group: "",
    age: "",
    weight: "",
    disease: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      mobile: formData.mobile,
      address: formData.address,
      working_address: formData.working_address,
      city: formData.city,
      pincode: formData.pincode,
      blood_group: formData.blood_group,
      age: Number(formData.age),
      weight: Number(formData.weight),
      disease: formData.disease || null,
    };

    try {
      const response = await donorRegister(payload);

      console.log("Registration Success:", response);

      alert("Registration Successful!");

      navigate("/donor/login");
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.detail || "Registration Failed");
      } else {
        alert("Unable to connect to server.");
      }
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <h2>🩸 Donor Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Residential Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="working_address"
            placeholder="Working Address"
            value={formData.working_address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            required
          />

          <select
            name="blood_group"
            value={formData.blood_group}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="weight"
            placeholder="Weight (kg)"
            value={formData.weight}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="disease"
            placeholder="Disease (Optional)"
            value={formData.disease}
            onChange={handleChange}
          />

          <button type="submit">
            Register
          </button>

        </form>

      </div>
    </div>
  );
};

export default Register;