import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import LoadingSpinner from "../components/LoadingSpinner";
import { showSuccess, showError } from "../utils/toast";
import "./Login.css";

// Login Page — authenticates users and stores session in localStorage
const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await loginUser(email, password);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      showSuccess("Login successful!");

      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Invalid email or password.");
      showError(error.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container page-container--centered">
      <section className="login">
        <h1 className="page-title">Login</h1>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {loading ? (
            <LoadingSpinner message="Logging in..." />
          ) : (
            <button type="submit">Login</button>
          )}

          <p className="login__register">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default Login;
