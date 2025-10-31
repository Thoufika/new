// src/components/AnimatedLink.jsx
import React from "react";
import { Link } from "react-router-dom";

const AnimatedLink = ({ to, children, className = "" }) => {
  return (
    <Link
      to={to}
      className={`${className} block transition duration-300 hover:translate-x-2`}
    >
      {children}
    </Link>
  );
};

export default AnimatedLink;
