import React, { useState } from 'react';
import './Contact.css';
import Section from '../components/Section';
import Button from '../components/Button';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your message, ${formData.name}! We'll get back to you soon.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Section id="contact" title="Get in Touch" subtitle="We'd love to hear from you" background="light">
      <div className="contact-container">
        <div className="contact-info">
          <div className="info-item">
            <div className="info-icon">📍</div>
            <div>
              <h3>Visit Us</h3>
              <p>123 Coffee Street<br />Brewville, CA 90210</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon">🕐</div>
            <div>
              <h3>Hours</h3>
              <p>Mon-Fri: 7am - 8pm<br />Sat-Sun: 8am - 9pm</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon">📞</div>
            <div>
              <h3>Contact</h3>
              <p>Phone: (555) 123-4567<br />Email: hello@cafeserenity.com</p>
            </div>
          </div>
        </div>

        <div className="contact-content">
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <Button type="submit">Send Message</Button>
            </form>
          </div>

          <div className="contact-map">
            <iframe 
              title="Café Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sCoffee%20Shop!5e0!3m2!1sen!2sus!4v1629900000000!5m2!1sen!2sus"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Contact;