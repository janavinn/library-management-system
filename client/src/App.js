// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import StudentPortal from "./Pages/StudentPortal";
import AdminPortal from "./Pages/AdminPortal"; // if you have it
import LibraryCatalog from "./Pages/LibraryCatalog";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Universal Login/Signup */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Portals */}
        <Route path="/studentportal" element={<StudentPortal />} />
        <Route path="/catalog" element={<LibraryCatalog />} />
        <Route path="/adminportal" element={<AdminPortal />} /> {/* Optional */}
      </Routes>
    </Router>
  );
}