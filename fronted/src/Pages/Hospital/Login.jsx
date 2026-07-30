import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { hospitalLogin } from "../../Services/auth";
import "./hospital.css";

function Login() {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!loginData.email || !loginData.password) {

      toast.error("Please enter Email and Password.");

      return;

    }

    try {

      setLoading(true);

      await hospitalLogin({
        email: loginData.email,
        password: loginData.password,
      });

      toast.success("Hospital Login Successful");

      navigate("/hospital/dashboard");

    } catch (error) {

      console.error(error);

      toast.error(
        error.response?.data?.detail ||
        "Invalid Email or Password"
      );

    } finally {

      setLoading(false);

    }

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

}

export default Login;