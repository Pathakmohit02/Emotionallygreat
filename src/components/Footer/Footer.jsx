import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-title">
          Emotional Wellness Counselling Singapore
        </h2>
        <p className="footer-subtitle">
          life can begin anew
        </p>
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-heading">Useful links</h3>
            <ul className="footer-links">
              <li>Home</li>
              <li>Articles</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
            <button className="footer-appointment">Appointment</button>
          </div>
          <div className="footer-section">
            <h3 className="footer-heading">Transport</h3>
            <p><strong>MRT:</strong><br /> <em>Orchard Station</em> (NSL or TEL line)</p>
            <p><strong>Bus:</strong><br />
              <em>Royal Thai Embassy</em> (bus stop 09179): 7, 36, 77, 105, 106, 111, 123, 132, 174, 502<br />
              <em>Opp Four Seasons Hotel</em> (bus stop 09111): 7, 36, 77, 105, 106, 111, 123, 132, 174
            </p>
          </div>
          <div className="footer-section">
            <h3 className="footer-heading">Transport</h3>
            <p><strong>Car:</strong><br />
              <em>Far East Shopping Centre</em><br />
              <a href="#">Click here for Far East Shopping Centre carpark rates</a>
            </p>
            <p>
              <em>Angullia Park open car park</em><br />
              <a href="#">Click here for Angullia Park carpark rates</a>
            </p>
          </div>
          {/* Contact */}
          <div className="footer-section">
            <h3 className="footer-heading">Contact</h3>
            <p>
              Address:<br />
              545 Orchard Road #04-11B,<br />
              Far East Shopping Centre,<br />
              Singapore 238882
            </p>
            <p>
              Email: <a href="mailto:carolghocy@gmail.com">carolghocy@gmail.com</a><br />
              Whatsapp: <a href="tel:+6598324947">+65 9832 4947</a>
            </p>
          </div>
        </div>
        <div className="footer-copyright">
          Copyright 2025 Emotional Wellness Counselling Singapore, all rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
