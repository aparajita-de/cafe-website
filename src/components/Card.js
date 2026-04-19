import React from 'react';
import './Card.css';

function Card({ image, title, price, description, category }) {
  return (
    <div className="card fade-in">
      <div className="card-image">
        <img src={image} alt={title} />
        {category && <span className="card-category">{category}</span>}
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3>{title}</h3>
          {price && <span className="card-price">${price}</span>}
        </div>
        {description && <p className="card-description">{description}</p>}
      </div>
    </div>
  );
}

export default Card;