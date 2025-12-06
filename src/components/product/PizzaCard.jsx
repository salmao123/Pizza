import React from 'react';
import { useCartContext } from '../../context/CartContext'; 
import '../../assets/styles/PizzaCard.css';

// Função auxiliar para formatar preço em Reais (Você pode implementar isso em src/utils/formatCurrency.js)
const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

// Componente que recebe os dados do produto via props
const PizzaCard = ({ product }) => {
  // Obtém a função de adicionar ao carrinho do Contexto
  const { addItemToCart } = useCartContext(); 

  // Função simplificada para adicionar o item (vamos aprimorar a seleção de opções depois)
  const handleAddToCart = () => {
    // Por enquanto, adicionamos o item sem nenhuma opção selecionada. 
    // Em uma versão mais avançada, um Modal de Configuração seria aberto aqui.
    const selectedOptions = {}; // Configuração de opções vazia por enquanto
    addItemToCart(product, selectedOptions);
    alert(`"${product.name}" adicionada ao carrinho!`); // Feedback visual simples
  };

  return (
    <div className="pizza-card">
      <div className="card-image-container">
        {/* Usar a imagem simulada do mockData */}
        <img src={product.image || 'placeholder.jpg'} alt={product.name} className="card-image" />
        {product.isPromotion && <span className="tag-promo">Promoção!</span>}
      </div>
      
      <div className="card-info">
        <h3>{product.name}</h3>
        <p className="card-description">{product.description}</p>
        
        <div className="card-footer">
          <span className="card-price">
            {formatCurrency(product.basePrice)}
          </span>
          
          <button 
            className="btn-add-cart"
            onClick={handleAddToCart}
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;