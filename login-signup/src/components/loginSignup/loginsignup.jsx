import React, { useState } from "react";
import "./loginsignup.css";

import user_icon from "../Assets/person.png";
import email_icon from "../Assets/email.png";
import password_icon from "../Assets/password.png";

function LoginSignup() {
  const [action, setAction] = useState("Login");
 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (action === "Sign Up") {
     console.log(formData);
      alert(`Account created successfully for ${formData.name}!`);
    } else {
      console.log("Email:", formData.email);
      console.log("Password:", formData.password);
      alert(`Welcome back, ${formData.email}!`);
    }

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="inputs">
          {action === "Sign Up" && (
            <div className="input">
              <img src={user_icon} alt="user" />
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
          )}

          <div className="input">
            <img src={email_icon} alt="email" />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="input">
            <img src={password_icon} alt="password" />
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
        </div>

        {action === "Login" && (
          <div className="forgot-password">
            Forgot Password? <span>Click Here</span>
          </div>
        )}

        <div className="submit-container">
          <button type="submit" className="submit-btn">
            {action === "Login" ? "Login" : "Sign Up"}
          </button>
          <div className="switch-container">
            {action === "Login" ? (
              <button
                className="submit-btn"
                onClick={() => setAction("Sign Up")}
              >
                Sign Up
              </button>
        ) : (
          <button
            className="submit-btn"
            onClick={() => setAction("Login")}
          >
            Login
          </button>
        )}
      </div>
        </div>
      </form>


    </div>
  );
};

export default LoginSignup;
