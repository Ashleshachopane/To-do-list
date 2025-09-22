import React, { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    } else {
      alert("Please fill in both fields");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img
          src="https://img.icons8.com/color/452/todo-list.png"
          alt="Task Icon"
        />
      </div>
      <div className="login-right">
        <h2>Welcome to Tasker</h2>
        <p>Please, insert your informations to access your tasks.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Insert your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Insert your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>
          <button type="submit">Sign In</button>
        </form>
        <p className="signup-text">
          Don’t have an account? <a href="#">Sign Up</a>
        </p>
      </div>
    </div>
  );
}
