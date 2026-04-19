import React from 'react';
import './Gallery.css';
import Section from '../components/Section';

function Gallery() {
  const galleryImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80', alt: 'Coffee preparation' },
    { id: 2, src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80', alt: 'Café interior' },
    { id: 3, src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80', alt: 'Latte art' },
    { id: 4, src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80', alt: 'Pastry display' },
    { id: 5, src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80', alt: 'Coffee beans' },
    { id: 6, src: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=600&q=80', alt: 'Café seating' },
    { id: 7, src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', alt: 'Barista at work' },
    { id: 8, src: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=600&q=80', alt: 'Dessert display' },
  ];

  return (
    <Section id="gallery" title="Gallery" subtitle="Moments captured at Café Serenity" background="dark">
      <div className="gallery-grid">
        {galleryImages.map(image => (
          <div key={image.id} className="gallery-item fade-in">
            <img src={image.src} alt={image.alt} loading="lazy" />
            <div className="gallery-overlay">
              <span>{image.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Gallery;