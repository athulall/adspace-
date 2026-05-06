import React from 'react';

import "../../Styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h3>RentMyAd</h3>
          <p>
            Connecting advertisers with premium ad spaces.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>AdSpace</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <ul>
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RentMyAd. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
