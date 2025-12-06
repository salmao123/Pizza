import React from 'react';
import PizzaCard from '../components/product/PizzaCard';
import { menuData } from '../data/menuData'; // Importar os dados mockados

const MenuPage = () => {
  return (
    <div className="menu-page-container">
      <h2>Cardápio Completo 😋</h2>
      
      <div className="card-grid">
        {/* Mapeia os dados mockados e renderiza um PizzaCard para cada item */}
        {menuData.map(product => (
          <PizzaCard 
            key={product.id} 
            product={product} 
          />
        ))}
      </div>
    </div>
  );
};

export default MenuPage;