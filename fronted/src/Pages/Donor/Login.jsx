import React, { useState } from "react";
import { donorLogin } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import "./Donor.css";

const Login = () => {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLoginData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      alert("Please enter Email and Password.");
      return;
    }

    try {

      setLoading(true);

      await donorLogin(loginData);

      // ❌ alert removed
      // ✅ Direct Dashboard
      navigate("/donor/dashboard");

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(
          error.response.data.detail ||
          "Invalid Email or Password"
        );
      } else {
        alert("Server Connection Failed");
      }

    } finally {

      setLoading(false);

    }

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

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

      </div>

    </div>

  );

};

export default Login;