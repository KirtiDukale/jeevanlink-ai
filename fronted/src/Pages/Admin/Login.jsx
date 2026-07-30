import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../../Services/auth";
import { toast } from "react-toastify";
import "./admin.css";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);
    setError("");

    if (!username || !password) {
      setError("Please enter Username and Password");
      setLoading(false);
      return;
    }

    try {

      await adminLogin({
        username,
        password,
      });

      // Success Toast
      toast.success("✅ Admin Login Successful");

      // Open Dashboard Immediately
      navigate("/admin/dashboard");

    } catch (err) {

      console.error(err);

      setError(
        err.response?.data?.detail ||
        "Invalid Username or Password"
      );

    } finally {

      setLoading(false);

    }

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

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
            disabled={loading}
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