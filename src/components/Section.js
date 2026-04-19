import React from 'react';
import './Section.css';

function Section({ title, subtitle, children, background = 'light' }) {
  return (
    <section className={`section section-${background}`}>
      <div className="container">
        {(title || subtitle) && (
          <div className="section-header">
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
        )}
        <div className="section-content">
          {children}
        </div>
      </div>
    </section>
  );
}

export default Section;