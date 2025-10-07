import React from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector('.navbar');
      if (window.scrollY > 10) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <img src="/logo.png" alt="Emotional Wellness Logo" />
      </div>
      <div className={`navbar__links ${menuOpen ? "active" : ""}`}>
        <a href="https://emotionallygreat.com/" target="_blank" rel="noopener noreferrer">Home</a>
        <a href="https://emotionallygreat.com/articles/" target="_blank" rel="noopener noreferrer">Articles</a>
        <a href="https://emotionallygreat.com/about-us/" target="_blank" rel="noopener noreferrer">About Us</a>
        <a href="https://emotionallygreat.com/contact-us/" target="_blank" rel="noopener noreferrer">Contact Us</a>
      </div>
      <a href="https://emotionallygreat.com/appointment/" target="_blank" rel="noopener noreferrer" className="navbar__button">
        Appointment
      </a>
      <button
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

export default Navbar;




