import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

const DEFAULT_FORM = { email: "", password: "" };

export default function Login() {
  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    document.title = "Login • Swapito";
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in ${form.email || "demo user"} (wire this up to auth).`);
  };

  return (
    <div className="auth-shell">
      <div className="auth-hero">
        <div className="auth-overlay">
          <p className="eyebrow">Welcome back</p>
          <h1>Login to Swapito</h1>
          <p>Manage your listings, track offers, and chat with buyers.</p>
        </div>
      </div>

      <div className="auth-form card">
        <h2>Sign in</h2>
        <p className="muted">Enter your details to access your dashboard.</p>

        <form className="auth-fields" onSubmit={handleSubmit}>
          <label>
            <span className="label">Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span className="label">Password</span>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="btn primary">
            Continue
          </button>
        </form>

        <p className="muted center">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
