import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

const DEFAULT_FORM = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function Register() {
  const [form, setForm] = useState(DEFAULT_FORM);

  useEffect(() => {
    document.title = "Register • Swapito";
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert(`Welcome to Swapito, ${form.name || "friend"}!`);
  };

  return (
    <div className="auth-shell reverse">
      <div className="auth-form card">
        <p className="eyebrow">Create account</p>
        <h2>Register to Swapito</h2>
        <p className="muted">List items, receive offers, and chat securely.</p>

        <form className="auth-fields" onSubmit={handleSubmit}>
          <label>
            <span className="label">Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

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

          <label>
            <span className="label">Confirm password</span>
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" className="btn primary">
            Create account
          </button>
        </form>

        <p className="muted center">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>

      <div className="auth-hero">
        <div className="auth-overlay">
          <p className="eyebrow">Swapito community</p>
          <h1>Trade smarter, shop better</h1>
          <p>Share your wishlist and match with nearby traders in minutes.</p>
        </div>
      </div>
    </div>
  );
}
