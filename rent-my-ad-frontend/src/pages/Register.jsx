import React, { useState } from "react";
import "../Styles/Signup.css";
import { registerUser } from "../api/authApi";
import { NavLink } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "advertiser",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!formData.name.trim()) {
      err.name = "Full name is required";
    }

    if (!formData.email) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = "Invalid email address";
    }

    if (!formData.password) {
      err.password = "Password is required";
    } else if (formData.password.length < 6) {
      err.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      err.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      err.confirmPassword = "Passwords do not match";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      alert("Registered successfully");
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={submit}>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <p className="error-text">{errors.name}</p>

        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />
        <p className="error-text">{errors.email}</p>

        <select
          value={formData.role}
          onChange={(e) =>
            setFormData({ ...formData, role: e.target.value })
          }
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
          }}
        >
          <option value="advertiser">Advertiser</option>
          <option value="owner">Space Owner</option>
        </select>

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <p className="error-text">{errors.password}</p>

        <input
          type="password"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={(e) =>
            setFormData({ ...formData, confirmPassword: e.target.value })
          }
        />
        <p className="error-text">{errors.confirmPassword}</p>

        <button type="submit">Create Account</button>

        <p className="signup-text">
          Already have an account? <NavLink to="/login-owner">Login</NavLink>
        </p>
      </form>
    </div>
  );
};

export default Register;
