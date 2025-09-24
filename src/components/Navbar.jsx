import React from "react";
import "./Navbar.css";

const Navbar = ({ onAddUser }) => {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">User Management Dashboard</h1>
      <button className="add-user-btn" onClick={onAddUser}>
        + Add User
      </button>
    </nav>
  );
};

export default Navbar;
