import React, { useState, useContext } from "react";
import "../Styles/Login.css";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!formdata.email) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formdata.email)) {
      err.email = "Invalid email";
    }

    if (!formdata.password) {
      err.password = "Password is required";
    } else if (formdata.password.length < 6) {
      err.password = "Password must be 6 characters";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // 🔥 MOCK login success (replace with API later)
    const userData = {
      email: formdata.email,
      role: "owner", // or advertiser
    };

    login(userData);     // ✅ THIS WAS MISSING
    navigate("/adspaces"); // or "/create"
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setFormdata({ ...formdata, email: e.target.value })
          }
        />
        <p className="error-text">{errors.email}</p>

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setFormdata({ ...formdata, password: e.target.value })
          }
        />
        <p className="error-text">{errors.password}</p>

        <button type="submit">Sign In</button>

        <p className="signup-text">
          Don’t have an account? <NavLink to="/register">Sign Up</NavLink>
        </p>
      </form>
    </div>
  );
};

export default Login;
