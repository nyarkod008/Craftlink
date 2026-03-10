import React from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "../styles/components.css";

const ServiceRequestPage = () => {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Request a Service</h1>
          <p className="page-subtitle">Tell us what you need help with and where to find you.</p>
        </div>

        <div className="form-container">
          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Request submitted! We will match you with a provider shortly.');
            window.location.href = "/dashboard";
          }}>
            <div className="form-group">
              <label className="form-label">Service category</label>
              <select className="form-select" defaultValue="" required>
                <option value="" disabled>Select category</option>
                <option value="domestic">Domestic (Plumbing, Electrical, Cleaning)</option>
                <option value="commercial">Commercial (Office setup, CCTV)</option>
                <option value="industrial">Industrial (Welding, Equipment)</option>
                <option value="professional">Professional (Tutors, Marketing)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Specific service needed</label>
              <input
                type="text"
                placeholder="e.g. Fix leaking tap in the kitchen"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                placeholder="e.g. East Legon, Accra"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input
                type="date"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Additional details</label>
              <textarea
                className="form-textarea"
                placeholder="Share any extra information that will help the artisan understand the job..."
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
              Submit Request
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ServiceRequestPage;

