import React from "react";
import "../../Styles/Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Rent Your Ad Space <br /> Or Book One Easily
        </h1>

        <p>
          Connect advertisers with premium ad spaces.
          Simple booking, transparent pricing, and secure payments.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Explore Ad Spaces</button>
          <button className="secondary-btn">List Your Space</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
