import React from 'react';
import './Home.css';
import Button from '../components/Button';

function Home() {
  const scrollToMenu = () => {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="home">
      <div className="home-overlay"></div>
      <div className="container home-content">
        <div className="home-text fade-in">
          <h1 className="home-title">
            Welcome to <span>Café Serenity</span>
          </h1>
          <p className="home-tagline">
            Experience the perfect blend of comfort and flavor in every cup
          </p>
          <Button onClick={scrollToMenu}>
            Explore Our Menu
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Home;