import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          Welcome to BookStore! We are passionate about bringing the best books
          right to your doorstep.
        </p>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <h2>Our Story</h2>
        <p>
          Founded in 2023, BookStore aims to connect readers with stories that
          inspire, educate, and entertain. From timeless classics to modern
          bestsellers, we curate a diverse selection to satisfy every reader’s
          appetite.
        </p>
      </section>

      {/* Our Mission */}
      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is simple: make books accessible and enjoyable for
          everyone. We strive to create a seamless shopping experience, from
          browsing to delivery, so you can focus on what matters most – reading!
        </p>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src="/images/team1.jpg" alt="Alice" />
            <h3>Alice Johnson</h3>
            <p>Founder & CEO</p>
          </div>
          <div className="team-member">
            <img src="/images/team2.jpg" alt="Bob" />
            <h3>Bob Smith</h3>
            <p>Head of Operations</p>
          </div>
          <div className="team-member">
            <img src="/images/team3.jpg" alt="Clara" />
            <h3>Clara Lee</h3>
            <p>Marketing Manager</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Join Our Community</h2>
        <p>
          Sign up today to receive exclusive offers, updates, and book
          recommendations tailored just for you!
        </p>
        <button onClick={() => window.location.href = "/signup"}>Sign Up</button>
      </section>
    </div>
  );
}

export default AboutUs;
