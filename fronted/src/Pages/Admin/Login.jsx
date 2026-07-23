import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    // Dummy Login

    setTimeout(() => {

      localStorage.setItem("adminToken", "dummy-token");

      navigate("/admin/dashboard");

      setLoading(false);

    }, 1000);

  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h1 className="login-title">
          Admin Login
        </h1>

        <p className="login-subtitle">
          Welcome to JeevanLink Admin Panel
        </p>

        <form className="login-form" onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="error-text">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-btn"
          >
            {loading ? "Loading..." : "Login"}
          </button>

        </form>

        <div className="login-footer">
          © 2026 JeevanLink
        </div>

      </div>

    </div>

  );

}

export default Login;