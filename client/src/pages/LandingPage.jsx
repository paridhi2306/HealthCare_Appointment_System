import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-container">
            <header className="hero-section">
                <div className="hero-content">
                    <h1>Your Health, Our Priority</h1>
                    <p>Book appointments with top doctors, manage your health records, and consult online seamlessly.</p>
                    <div className="cta-buttons">
                        <Link to="/register" className="btn btn-primary">Get Started</Link>
                        <Link to="/login" className="btn btn-secondary">Login</Link>
                    </div>
                </div>
                <div className="hero-image">
                    {/* Placeholder for hero image or illustration */}
                    <div className="placeholder-image">Healthcare Illustration</div>
                </div>
            </header>

            <section className="features-section">
                <h2>Why Choose Us?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <h3>Easy Booking</h3>
                        <p>Schedule appointments with just a few clicks.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Expert Doctors</h3>
                        <p>Access a network of qualified healthcare professionals.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Secure Records</h3>
                        <p>Your medical history is safe and easily accessible.</p>
                    </div>
                </div>
            </section>

            <footer className="landing-footer">
                <p>&copy; {new Date().getFullYear()} Healthcare System. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
