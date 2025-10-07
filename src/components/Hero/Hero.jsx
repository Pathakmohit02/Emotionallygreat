import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-image">
          <img
            src="/main.jpg"
            alt="Therapist"
            className="main-photo"
          />
          <img
            src="happy.jpg"
            alt="ADHD Icon"
            className="icon icon-left"
          />
          <img
            src="holding.jpg"
            alt="Brain Icon"
            className="icon icon-right"
          />
        </div>

        <div className="hero-content">
          
          <h1>
           Emotional Wellness Counselling Singapore
          </h1>
          <h4>life can begin anew</h4>
          <p>
           Feeling overwhelmed, anxious or stuck?
           You are not alone.
           Start your journey to healing and resilience.
          </p>
          <div className="hero-buttons">
            <button className="btn primary">Services</button>
            <button className="btn secondary">Let's talk</button>
          </div>
        </div>
      </div>

      <div className="social-icons">
  <a href="https://www.facebook.com/" aria-label="Facebook">
    <img src="/fb.jpeg" alt="Facebook" />
  </a>
  <a href="https://x.com/i/flow/login" aria-label="Twitter">
    <img src="/twitter.png" alt="Twitter" />
  </a>
  <a href="https://www.linkedin.com/" aria-label="LinkedIn">
    <img src="/linkedin.png" alt="LinkedIn" />
  </a>
  <a href="https://www.whatsapp.com/?lang=en" aria-label="Whatsapp">
    <img src="/whatsapp2.jpeg" alt="Whatsapp" />
  </a>
</div>

    </section>
  );
};

export default Hero;














