import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import "../styles/dashboard.css";
import "../styles/categories.css";

const serviceCategories = [
  {
    title: "Domestic",
    items: [
      { name: "Plumbing", icon: "🔧" },
      { name: "Electrical repairs", icon: "⚡" },
      { name: "Cleaning", icon: "🧹" },
      { name: "Carpentry", icon: "🪚" }
    ]
  },
  {
    title: "Commercial",
    items: [
      { name: "Office setup", icon: "🏢" },
      { name: "CCTV installation", icon: "📹" },
      { name: "Networking", icon: "🌐" }
    ]
  },
  {
    title: "Industrial",
    items: [
      { name: "Welding", icon: "🔥" },
      { name: "Equipment repair", icon: "⚙️" }
    ]
  },
  {
    title: "Professional",
    items: [
      { name: "Digital marketing", icon: "📈" },
      { name: "Tutors", icon: "📚" },
      { name: "Tailoring", icon: "✂️" },
      { name: "Graphic design", icon: "🎨" }
    ]
  }
];

const Dashboard = () => {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content cl-dashboard">
        <section className="cl-dashboard__section">
          <h1 className="cl-dashboard__title">Welcome back!</h1>
          <p className="cl-dashboard__subtitle">
            Book trusted artisans and service providers in minutes.
          </p>
        </section>

        <section className="cl-dashboard__section">
          <div className="cl-dashboard__section-header">
            <h2 className="cl-dashboard__section-title">CraftLink Premium</h2>
            <span className="cl-dashboard__badge">Recommended</span>
          </div>
          <p className="cl-dashboard__section-text" style={{ marginBottom: "20px" }}>
            Choose a service category to see curated pros for your needs.
          </p>

          <div className="categories-container" style={{ gap: "2rem", paddingBottom: "2rem" }}>
            {serviceCategories.map((section, idx) => (
              <CategoryCard key={idx} title={section.title} items={section.items} />
            ))}
          </div>
        </section>

        <section className="cl-dashboard__section" style={{ marginTop: "20px" }}>
          <h2 className="cl-dashboard__section-title">CraftLink Flex</h2>
          <p className="cl-dashboard__section-text">
            Describe what you need and we&apos;ll match you with the right artisan.
          </p>

          <div className="cl-dashboard-flex">
            <form
              className="cl-dashboard-flex__form"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "/service-request";
              }}
            >
              <label className="cl-dashboard-flex__label">
                What do you need help with?
                <input
                  type="text"
                  placeholder="e.g. Fix leaking tap in the kitchen"
                  className="cl-dashboard-flex__input"
                />
              </label>

              <label className="cl-dashboard-flex__label">
                Service category
                <select className="cl-dashboard-flex__select" defaultValue="">
                  <option value="" disabled>Select category</option>
                  <option value="domestic">Domestic</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="professional">Professional</option>
                </select>
              </label>

              <button type="submit" className="cl-dashboard-flex__button">
                Quick Request
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;


