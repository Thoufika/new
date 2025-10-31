import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import ContactUs from './pages/ContactUs';
import Subpage1 from './pages/Subpage1'; // Import Subpage1
import Subpage2 from './pages/Subpage2'; // Import Subpage2
import './index.css'; // Import Tailwind CSS here

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          
          <Route path="about" element={<AboutUs />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<ContactUs />} />
          {/* Add Subpages */}
          <Route path="subpage1" element={<Subpage1 />} />
          <Route path="subpage2" element={<Subpage2 />} />
        </Route>
      </Routes>
    </Router>
  </React.StrictMode>
);
