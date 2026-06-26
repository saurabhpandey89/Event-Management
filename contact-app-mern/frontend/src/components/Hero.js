import React from 'react';
import '../styles/Hero.css';

const Hero = ({ isDark }) => {
  return (
    <section className={`hero ${isDark ? 'dark' : 'light'}`}>
      <div className="container hero-simple">
        <h2 className="hero-title">Reach out to us</h2>
        <div className="hero-media">
          <img src="/assets/lumina.jpg"
               srcSet="/assets/lumina.jpg 1200w, /assets/lumina.jpg 800w, /assets/lumina.jpg 400w"
               sizes="100vw"
               loading="lazy"
               alt="Lumina venue" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
