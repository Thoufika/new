
import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // Ensure this import is correct
import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="p-4 min-h-screen flex flex-col">
        {/* Outlet will render the dynamic content here */}
        <Outlet />
      </div>
      <Footer /> {/* Add the Footer component here */}
    </div>
  );
};

export default App;

