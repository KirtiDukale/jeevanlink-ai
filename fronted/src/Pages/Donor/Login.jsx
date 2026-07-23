import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Donor.css";

const Login = () => {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      alert("Please enter Email and Password.");
      return;
    }

    console.log(loginData);

    // Temporary Login
    localStorage.setItem("donorToken", "true");

    // Direct Dashboard
    navigate("/donor/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2>🩸 Donor Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>
    </div>
  );
};

export default Login;