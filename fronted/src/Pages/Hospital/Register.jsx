import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { hospitalRegister } from "../../Services/auth";
import "./hospital.css";

function Register() {
  const navigate = useNavigate();

  const [hospital, setHospital] = useState({
    hospital_name: "",
    registration_number: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    address: "",
    city: "",
    license: "",
  });

  const [loading, setLoading] = useState(false);

  // ==========================
  // Handle Input Change
  // ==========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setHospital((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================
  // Register Hospital
  // ==========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (hospital.password !== hospital.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        hospital_name: hospital.hospital_name,
        registration_number: hospital.registration_number,
        email: hospital.email,
        password: hospital.password,
        mobile: hospital.mobile,
        address: hospital.address,
        city: hospital.city,
        license: hospital.license,
      };

      await hospitalRegister(payload);

      alert("✅ Hospital Registered Successfully");

      navigate("/hospital/login");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Hospital Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">

      <div className="register-card">

        {/* Top Login Button */}

        <div className="register-top">

          <button
            className="login-top-btn"
            onClick={() => navigate("/hospital/login")}
          >
            Login
          </button>

        </div>

        <h2>🏥 Hospital Registration</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="hospital_name"
            placeholder="Hospital Name"
            value={hospital.hospital_name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="registration_number"
            placeholder="Hospital Registration Number"
            value={hospital.registration_number}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={hospital.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={hospital.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={hospital.confirmPassword}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={hospital.mobile}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Hospital Address"
            value={hospital.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={hospital.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="license"
            placeholder="Hospital License Number"
            value={hospital.license}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register Hospital"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;