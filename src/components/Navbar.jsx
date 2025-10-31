// Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AnimatedLink from "./AnimatedLink"; // ensure this file exists and is correctly imported


const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const closeDropdown = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", closeDropdown);
    return () => {
      document.removeEventListener("click", closeDropdown);
    };
  }, []);

  return (
    <nav className="fixed w-full z-50">
      {/* Top Row */}
      <div className="bg-green-700 bg-opacity-70 backdrop-blur-md text-white animate-fadeInDown">
        <div className="container mx-auto flex justify-between items-center py-2 px-6">
          <div className="text-xs">
            <span>Call us: +1 (234) 567-890</span>
          </div>
          <div className="flex space-x-4 text-xs">
            <a href="#" className="hover:text-green-300 transition">Facebook</a>
            <a href="#" className="hover:text-green-300 transition">Twitter</a>
            <a href="#" className="hover:text-green-300 transition">Instagram</a>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="bg-green-700 bg-opacity-80 backdrop-blur-md shadow-md text-white animate-slideDown">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-3xl font-bold tracking-wide">
            <Link to="/" className="hover:text-green-300 transition duration-300">
              Enviro Green
            </Link>
          </h1>
          <ul className="flex space-x-6">
            {/* Home with Dropdown */}
            <li className="relative" ref={dropdownRef}>
              <div className="flex items-center space-x-1">
                <Link to="/" className="hover:text-green-300 transition duration-300 text-lg font-medium">
                  Home
                </Link>
                <button
                  onClick={toggleDropdown}
                  className="flex items-center justify-center w-6 h-6 bg-green-900 hover:bg-green-800 text-xs text-white rounded-full transition duration-300"
                  aria-label="Toggle Dropdown"
                >
                  ▼
                </button>
              </div>
              {dropdownOpen && (
                <ul className="absolute top-12 left-0 w-48 bg-white text-black rounded-lg shadow-lg border border-gray-200 animate-dropdown">
                  <li className="p-3 text-sm hover:bg-green-600 transition duration-300">
                    <AnimatedLink to="/subpage1" className="hover:translate-x-2">
                      Subpage 1
                    </AnimatedLink>
                  </li>
                  <li className="p-3 text-sm hover:bg-green-600 transition duration-300">
                    <AnimatedLink to="/subpage2" className="hover:translate-x-2">
                      Subpage 2
                    </AnimatedLink>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <Link to="/about" className="hover:text-green-300 transition duration-300 text-lg font-medium">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-green-300 transition duration-300 text-lg font-medium">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-300 transition duration-300 text-lg font-medium">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
