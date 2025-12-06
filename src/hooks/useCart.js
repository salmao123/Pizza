import { useState } from 'react';

// Hook personalizado que gerencia a lógica do carrinho
export const useCart = () => {
  const [cartItems, setCartItems] = useState([]);

  // Função para adicionar um item ao carrinho
  const addItemToCart = (product, options) => {
    // Para simplificar, vamos criar um ID único para cada item no carrinho,
    // pois duas Pizzas Margherita com diferentes bordas são itens distintos.
    const newItem = {
      ...product,
      ...options, // Inclui o tamanho, borda e extras selecionados
      cartItemId: Date.now(), // ID único para o item no carrinho
      quantity: 1,
    };
    
    // Simplesmente adiciona o novo item ao array
    setCartItems((prevItems) => [...prevItems, newItem]);
  };

  // Função para remover um item do carrinho (pelo ID único)
  const removeItemFromCart = (cartItemId) => {
    setCartItems((prevItems) => 
      prevItems.filter(item => item.cartItemId !== cartItemId)
    );
  };

  // Função para calcular o subtotal de um item
  const calculateItemSubtotal = (item) => {
    let subtotal = item.basePrice * item.quantity;
    
    // 1. Aplicar multiplicador de tamanho
    if (item.size && item.size.multiplier) {
      subtotal *= item.size.multiplier;
    }

    // 2. Adicionar preço da borda (crust)
    if (item.crust && item.crust.price) {
      subtotal += item.crust.price;
    }
    
    // 3. Adicionar preço dos extras
    // (Aqui você precisaria somar o preço de todos os extras selecionados. 
    // Por simplicidade, vamos considerar um campo 'totalExtrasPrice' nas options)
    if (item.totalExtrasPrice) {
      subtotal += item.totalExtrasPrice;
    }
    
    return subtotal;
  };
  
  // Função para calcular o total geral do carrinho
  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + calculateItemSubtotal(item);
    }, 0);
  };

  return {
    cartItems,
    addItemToCart,
    removeItemFromCart,
    calculateItemSubtotal,
    calculateCartTotal,
    cartCount: cartItems.length,
  };
};