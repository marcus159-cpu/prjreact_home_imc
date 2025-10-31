import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCalculator } from "react-icons/fa";

const Navbar = () => {
  const activeLinkStyle = {
    color: '#818cf8', 
    textDecoration: 'underline',
  };

  return (
    <nav className="bg-gray-800 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-400 flex items-center gap-2"><FaCalculator />CountIMC Inc.</Link>
        <div className="space-x-6">
          <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : undefined} className="hover:text-indigo-300 transition-colors">Home</NavLink>
          <NavLink to="/imc" style={({ isActive }) => isActive ? activeLinkStyle : undefined} className="hover:text-indigo-300 transition-colors">IMC</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;