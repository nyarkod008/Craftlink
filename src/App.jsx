import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/global.css";
import LoginPage from "./pages/LoginPage.jsx";
import OtpVerificationPage from "./pages/OtpVerificationPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CategoriesPage from "./pages/CategoriesPage.jsx";
import ServiceRequestPage from "./pages/ServiceRequestPage.jsx";
import ArtisanProfilePage from "./pages/ArtisanProfilePage.jsx";
import ReviewPage from "./pages/ReviewPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/verify-otp" element={<OtpVerificationPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/service-request" element={<ServiceRequestPage />} />
        <Route path="/artisans/:artisanId" element={<ArtisanProfilePage />} />
        <Route path="/review/:artisanId" element={<ReviewPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

