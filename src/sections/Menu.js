import React, { useState } from 'react';
import './Menu.css';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');

  const menuItems = [
    // Coffee
    { id: 1, name: 'Espresso', price: '3.50', category: 'coffee', description: 'Rich and bold single shot', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80' },
    { id: 2, name: 'Cappuccino', price: '4.50', category: 'coffee', description: 'Espresso with steamed milk foam', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80' },
    { id: 3, name: 'Latte', price: '4.75', category: 'coffee', description: 'Smooth espresso with creamy milk', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80' },
    { id: 4, name: 'Cold Brew', price: '4.25', category: 'coffee', description: 'Slow-steeped for 18 hours', image: 'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=400&q=80' },
    // Snacks
    { id: 5, name: 'Avocado Toast', price: '8.50', category: 'snacks', description: 'Sourdough with fresh avocado', image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=400&q=80' },
    { id: 6, name: 'Breakfast Sandwich', price: '7.50', category: 'snacks', description: 'Egg, cheese, and bacon on brioche', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80' },
    { id: 7, name: 'Soup of the Day', price: '6.50', category: 'snacks', description: 'Seasonal homemade soup', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80' },
    // Desserts
    { id: 8, name: 'Chocolate Cake', price: '5.50', category: 'desserts', description: 'Rich and moist chocolate layers', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80' },
    { id: 9, name: 'Croissant', price: '3.75', category: 'desserts', description: 'Buttery, flaky French pastry', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80' },
    { id: 10, name: 'Tiramisu', price: '6.00', category: 'desserts', description: 'Classic Italian coffee dessert', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80' },
    { id: 11, name: 'Blueberry Muffin', price: '3.50', category: 'desserts', description: 'Fresh baked with real blueberries', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80' },
  ];

  const categories = ['all', 'coffee', 'snacks', 'desserts'];
  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <Section id="menu" title="Our Menu" subtitle="Crafted with love, served with warmth" background="light">
      <div className="menu-container">
        <div className="menu-filters">
          {categories.map(category => (
            <Button 
              key={category}
              variant={activeCategory === category ? 'primary' : 'secondary'}
              onClick={() => setActiveCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Button>
          ))}
        </div>
        
        <div className="menu-grid">
          {filteredItems.map(item => (
            <Card 
              key={item.id}
              image={item.image}
              title={item.name}
              price={item.price}
              description={item.description}
              category={item.category}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Menu;