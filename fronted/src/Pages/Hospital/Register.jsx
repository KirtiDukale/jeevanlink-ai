import { useState } from "react";

function Register() {
  const [hospital, setHospital] = useState({
    hospitalName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    licenseNumber: "",
    certificate: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setHospital({
      ...hospital,
      [name]: value,
    });
  };

  const handleFile = (e) => {
    setHospital({
      ...hospital,
      certificate: e.target.files[0],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !hospital.hospitalName ||
      !hospital.email ||
      !hospital.phone ||
      !hospital.password ||
      !hospital.confirmPassword ||
      !hospital.address ||
      !hospital.city ||
      !hospital.state ||
      !hospital.pincode ||
      !hospital.licenseNumber ||
      !hospital.certificate
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (hospital.password !== hospital.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log(hospital);

    alert("Hospital Registered Successfully!");

    setHospital({
      hospitalName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      licenseNumber: "",
      certificate: null,
    });

    e.target.reset();
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <h2>🏥 Hospital Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="hospitalName"
            placeholder="Hospital Name"
            value={hospital.hospitalName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={hospital.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={hospital.phone}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={hospital.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={hospital.confirmPassword}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={hospital.address}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={hospital.city}
            onChange={handleChange}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={hospital.state}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={hospital.pincode}
            onChange={handleChange}
          />

          <input
            type="text"
            name="licenseNumber"
            placeholder="License Number"
            value={hospital.licenseNumber}
            onChange={handleChange}
          />

          <label>Upload Registration Certificate</label>

          <input
            type="file"
            onChange={handleFile}
          />

          <button type="submit">
            Register Hospital
          </button>

        </form>
      </div>
    </div>
  );
}

export default Register;