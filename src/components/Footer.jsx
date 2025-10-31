import React from "react";
import { Link } from "react-router-dom";
// Import the specific icons from react-icons
import { FaFacebook, FaTwitter, FaInstagram, FaArrowUp } from "react-icons/fa"; // Add FaArrowUp for the scroll-up icon

const Footer = () => {
  // Function to scroll to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Smooth scrolling
    });
  };

  return (
    <footer className="bg-green-700 bg-opacity-90 text-white py-8 mt-16 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Left Section: Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Enviro Green</h3>
            <p className="text-sm mb-2">Address: 123 Green Street, City, Country</p>
            <p className="text-sm">Call us: +1 (234) 567-890</p>
          </div>

          {/* Right Section: Social Media */}
          <div className="flex space-x-6 text-lg">
            <a href="#" className="hover:text-green-300 transition">
              <FaFacebook /> {/* Facebook icon */}
            </a>
            <a href="#" className="hover:text-green-300 transition">
              <FaTwitter /> {/* Twitter icon */}
            </a>
            <a href="#" className="hover:text-green-300 transition">
              <FaInstagram /> {/* Instagram icon */}
            </a>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="mt-6 text-center text-sm">
          <p>&copy; 2025 Enviro Green. All rights reserved.</p>
        </div>

        {/* Scroll-to-Top Arrow Icon */}
        <div 
          className="absolute bottom-8 right-8 cursor-pointer text-2xl text-white hover:text-green-300 transition duration-300"
          onClick={scrollToTop} // Attach the scroll function to the arrow click
        >
          <FaArrowUp /> {/* Scroll-to-Top Icon */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
