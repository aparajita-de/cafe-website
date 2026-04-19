import React from 'react';
import './About.css';
import Section from '../components/Section';

function About() {
  return (
    <Section id="about" title="Our Story" subtitle="A journey of passion and flavor" background="dark">
      <div className="about-content">
        <div className="about-text fade-in">
          <p className="about-story">
            Founded in 2018, Café Serenity began as a dream to create a warm, 
            inviting space where people could escape the hustle of daily life 
            and savor exceptional coffee. Our founders, Sarah and Michael, 
            traveled the world exploring coffee cultures and brought back 
            the finest beans and brewing techniques.
          </p>
          <p className="about-story">
            Today, we're proud to serve our community with carefully curated 
            coffee selections, homemade pastries, and a commitment to 
            sustainable practices. Every cup we serve is crafted with love 
            and attention to detail.
          </p>
          <div className="about-features">
            <div className="feature">
              <div className="feature-icon">🌱</div>
              <h3>Sustainable</h3>
              <p>Eco-friendly practices & ethically sourced beans</p>
            </div>
            <div className="feature">
              <div className="feature-icon">☕</div>
              <h3>Artisanal</h3>
              <p>Hand-crafted beverages by skilled baristas</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🏠</div>
              <h3>Cozy</h3>
              <p>A warm atmosphere for work or relaxation</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;