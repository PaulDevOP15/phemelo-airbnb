import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import LoadingSpinner from "../components/LoadingSpinner";
import { showSuccess, showError } from "../utils/toast";
import "./Register.css";

// Registration page — creates a new user account
const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      showError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });

      showSuccess("Account created successfully!");

      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed.");
      showError(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container page-container--centered">
      <section className="register">
        <div className="register__container">
          <h1 className="page-title">Create Account</h1>

          {error && <p className="register__error">{error}</p>}

          <form onSubmit={handleSubmit} className="register__form">
          <label>First Name</label>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <label>Last Name</label>

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          {loading ? (
            <LoadingSpinner message="Creating account..." />
          ) : (
            <button type="submit">Create Account</button>
          )}
        </form>

        <p className="register__login">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
      </section>
    </div>
  );
};

export default Register;
