// src/components/SignUpForm.jsx
import React, { useState } from "react";
import axios from "axios";

const SignUpForm = ({ onClose, onSwitchToSignIn, theme }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = formData;

    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      await axios.post("http://localhost:9091/api/auth/signup", formData);
      alert("User registered successfully");
      onClose();
    } catch (error) {
      console.error("Signup error:", error);
      setError("Error creating account");
    }
  };

  return (
    <div className="p-4">
      <h2
        className="text-center mb-4"
        style={{ color: theme === "dark-theme" ? "white" : "black" }}
      >
        Sign Up
      </h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label
            htmlFor="firstName"
            className="form-label"
            style={{ color: theme === "dark-theme" ? "white" : "black" }}
          >
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            className="form-control"
            value={formData.firstName}
            onChange={handleChange}
            style={{
              backgroundColor: theme === "dark-theme" ? "#3a3a3a" : "white",
              color: theme === "dark-theme" ? "white" : "black",
              border:
                theme === "dark-theme"
                  ? "1px solid #444"
                  : "1px solid #ced4da",
            }}
            required
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="lastName"
            className="form-label"
            style={{ color: theme === "dark-theme" ? "white" : "black" }}
          >
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            className="form-control"
            value={formData.lastName}
            onChange={handleChange}
            style={{
              backgroundColor: theme === "dark-theme" ? "#3a3a3a" : "white",
              color: theme === "dark-theme" ? "white" : "black",
              border:
                theme === "dark-theme"
                  ? "1px solid #444"
                  : "1px solid #ced4da",
            }}
            required
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="email"
            className="form-label"
            style={{ color: theme === "dark-theme" ? "white" : "black" }}
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            style={{
              backgroundColor: theme === "dark-theme" ? "#3a3a3a" : "white",
              color: theme === "dark-theme" ? "white" : "black",
              border:
                theme === "dark-theme"
                  ? "1px solid #444"
                  : "1px solid #ced4da",
            }}
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="password"
            className="form-label"
            style={{ color: theme === "dark-theme" ? "white" : "black" }}
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="form-control"
            value={formData.password}
            onChange={handleChange}
            style={{
              backgroundColor: theme === "dark-theme" ? "#3a3a3a" : "white",
              color: theme === "dark-theme" ? "white" : "black",
              border:
                theme === "dark-theme"
                  ? "1px solid #444"
                  : "1px solid #ced4da",
            }}
            required
          />
        </div>

        <button
          type="submit"
          className="btn w-100 mb-3"
          style={{
            backgroundColor: theme === "dark-theme" ? "#4431D1" : "#0d6efd",
            color: "white",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          Register
        </button>

        <div className="text-center mt-3">
          <p style={{ color: theme === "dark-theme" ? "#aaa" : "#666" }}>
            Already have an account?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={onSwitchToSignIn}
              style={{
                color: theme === "dark-theme" ? "#7d9cff" : "#0d6efd",
                textDecoration: "none",
              }}
            >
              Sign In
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
