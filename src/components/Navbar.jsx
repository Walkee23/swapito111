import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, Bell, UserRound } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="swapito-nav">
      <div className="container nav-wrapper">
        <Link to="/" className="brand">
          Swapito
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <a href="#categories">Categories</a>
          <NavLink to="/profile">Dashboard</NavLink>
        </nav>

        <div className="nav-search">
          <Search size={18} />
          <input placeholder="Search for products or people" />
        </div>

        <div className="nav-actions">
          <Link to="/create" className="btn-outline">
            + Create listing
          </Link>
          <button type="button" className="icon-button" aria-label="Notifications">
            <Bell size={18} />
          </button>
          <NavLink to="/login" className="icon-button" aria-label="Profile">
            <UserRound size={18} />
          </NavLink>
        </div>
      </div>
    </header>
  );
}
