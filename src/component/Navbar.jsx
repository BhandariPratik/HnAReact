import React from "react";
import { Link } from "react-router-dom";
import "../Style/main.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">ARCH STUDIO</div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/team">Team</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
};

export default Navbar;