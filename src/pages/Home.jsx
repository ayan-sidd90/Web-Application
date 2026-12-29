
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="home-navbar">
        <Link to="/" className="home-logo">
          Swift<span>Ship.</span>
        </Link>

        <div className="home-nav-links">
          <Link to="/">Home</Link>
          <Link to="/track">Track Parcel</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-register">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">FAST & RELIABLE DELIVERY</span>

          <h1>
            Delivering Your
            <span> World,</span>
            <br />
            One Parcel at a Time.
          </h1>

          <p>
            Send parcels safely and quickly with SwiftShip.
            We make every delivery simple, secure and reliable.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Book a Shipment →
            </Link>

            <Link to="/track" className="secondary-btn">
              Track Your Parcel
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Fast</h3>
              <p>Delivery Service</p>
            </div>
            <div>
              <h3>Safe</h3>
              <p>Parcel Handling</p>
            </div>
            <div>
              <h3>Easy</h3>
              <p>Online Tracking</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="delivery-circle">
            <div className="delivery-box">📦</div>
            <div className="delivery-truck">🚚</div>
          </div>
          <div className="floating-label">
            ✓ Your Parcel, Our Priority
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <span className="section-tag">OUR SERVICES</span>
        <h2>Delivery Solutions Made Easy</h2>
        <p className="section-description">
          Everything you need for a smooth delivery experience.
        </p>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">📦</div>
            <h3>Parcel Delivery</h3>
            <p>Send your packages safely to their destination.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">🚚</div>
            <h3>Fast Shipping</h3>
            <p>Reliable delivery service for your important parcels.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">📍</div>
            <h3>Live Tracking</h3>
            <p>Check your shipment status using your tracking ID.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div>
          <span className="section-tag">WHY SWIFTSHIP?</span>
          <h2>Your Delivery, Our Responsibility.</h2>
          <p>
            From booking to delivery, SwiftShip helps you manage
            your shipments with a simple and convenient experience.
          </p>
        </div>

        <div className="why-points">
          <p>✓ Simple online shipment booking</p>
          <p>✓ Easy parcel tracking</p>
          <p>✓ Secure shipment management</p>
          <p>✓ Convenient customer dashboard</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Ready to Send Your Parcel?</h2>
        <p>Join SwiftShip and make your deliveries easier.</p>
        <Link to="/register">Get Started Today →</Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>Swift<span>Ship.</span></h2>
        <p>Fast, Safe & Reliable Delivery.</p>
        <p>© 2026 SwiftShip Logistics. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
