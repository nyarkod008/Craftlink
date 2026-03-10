import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import HeroSection from "../components/HeroSection.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import "../styles/utils.css";
import "../styles/categories.css";

const HomePage = () => {
  return (
    <div className="page">
      <Navbar />

      <main className="page-content" style={{ maxWidth: '1440px', paddingBottom: '0' }}>

        <HeroSection />

        {/* HOW IT WORKS SECTION (ADDED) */}
        <section style={{ padding: "80px 20px", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "2.5rem", marginBottom: "12px", color: "var(--color-text-main)" }}>
            How It <span style={{ color: "var(--color-gold)" }}>Works</span>
          </h2>

          <p style={{ color: "var(--color-text-muted)", marginBottom: "50px" }}>
            Getting the right artisan is simple and fast.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
            gap: "30px",
            maxWidth: "900px",
            margin: "0 auto"
          }}>

            <div style={{ background: "var(--color-surface-2)", padding: "30px", borderRadius: "16px" }}>
              <h3 style={{ marginBottom: "10px" }}>1. Post Your Job</h3>
              <p style={{ color: "var(--color-text-dim)" }}>
                Describe the service you need and submit your request.
              </p>
            </div>

            <div style={{ background: "var(--color-surface-2)", padding: "30px", borderRadius: "16px" }}>
              <h3 style={{ marginBottom: "10px" }}>2. Get Matched</h3>
              <p style={{ color: "var(--color-text-dim)" }}>
                Skilled artisans near you respond quickly.
              </p>
            </div>

            <div style={{ background: "var(--color-surface-2)", padding: "30px", borderRadius: "16px" }}>
              <h3 style={{ marginBottom: "10px" }}>3. Hire the Best</h3>
              <p style={{ color: "var(--color-text-dim)" }}>
                Choose the best artisan and get the job done professionally.
              </p>
            </div>

          </div>
        </section>

        <div style={{ maxWidth: '1024px', margin: '0 auto', padding: '0 16px' }}>
          
          {/* Overlapping Quick Services Layout (Inspired by Telerik ref) */}
          <section style={{ 
            transform: 'translateY(-100px)', 
            position: 'relative', 
            zIndex: 10,
            marginBottom: '-40px'
          }}>
         
          </section>

          {/* Features Section */}
          <section id="features" className="text-section" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: '40px 0', marginBottom: '60px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '2.5rem', color: 'var(--color-text-main)', marginBottom: '12px' }}>
                Why Choose <span style={{ color: 'var(--color-gold)' }}>CraftLink?</span>
              </h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>
                We provide the most reliable and seamless marketplace for connecting with top-rated local professionals instanly.
              </p>
            </div>
            
            <div className="feature-grid">
              <div className="feature-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
                <span className="feature-icon" style={{ fontSize: '3rem', margin: '0 auto 20px', background: 'rgba(212, 175, 55, 0.1)', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: 'var(--color-gold)' }}>🛡️</span>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--color-text-main)' }}>Vetted Professionals</h3>
                <p style={{ color: 'var(--color-text-dim)', lineHeight: '1.6' }}>Every artisan undergoes a strict review process to ensure top-tier quality and safety.</p>
              </div>

              <div className="feature-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
                <span className="feature-icon" style={{ fontSize: '3rem', margin: '0 auto 20px', background: 'rgba(212, 175, 55, 0.1)', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: 'var(--color-gold)' }}>⚡</span>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--color-text-main)' }}>Instant Booking</h3>
                <p style={{ color: 'var(--color-text-dim)', lineHeight: '1.6' }}>Request exactly what you need in seconds with our CraftLink Flex engine.</p>
              </div>

              <div className="feature-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
                <span className="feature-icon" style={{ fontSize: '3rem', margin: '0 auto 20px', background: 'rgba(212, 175, 55, 0.1)', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: 'var(--color-gold)' }}>⭐</span>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '12px', color: 'var(--color-text-main)' }}>Community Driven</h3>
                <p style={{ color: 'var(--color-text-dim)', lineHeight: '1.6' }}>Make decisions based on honest, verified reviews from real customers near you.</p>
              </div>
            </div>
          </section>
          
          {/* Lower CTA Section */}
          <section className="text-section" style={{ textAlign: 'center', padding: '60px 24px', background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, var(--color-surface-2) 100%)', marginBottom: '80px', borderRadius: '24px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--color-text-main)' }}>Ready to get started?</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 32px' }}>
              Join thousands of users who have already found their perfect service match on CraftLink.
            </p>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn-primary" style={{ minWidth: '180px', padding: '16px 24px', fontSize: '1.05rem' }}>Find an Artisan</Link>
              <Link to="/login" className="btn-secondary" style={{ minWidth: '180px', padding: '16px 24px', fontSize: '1.05rem' }}>Join as Professional</Link>
            </div>
          </section>

        </div>

      </main>

      <Footer />
    </div>
  );
};

export default HomePage;