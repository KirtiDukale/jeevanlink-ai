import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./hospital.css";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setLoginData({
      ...loginData,
      [name]: type === "checkbox" ? checked : value,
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
    localStorage.setItem("hospitalToken", "true");

    // Direct Dashboard
    navigate("/hospital/dashboard");

  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2>🏥 Hospital Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Hospital Email"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          <div className="password-box">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="show-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          <div className="login-options">

            <label>

              <input
                type="checkbox"
                name="remember"
                checked={loginData.remember}
                onChange={handleChange}
              />

              Remember Me

            </label>

            <a href="#">Forgot Password?</a>

          </div>

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;