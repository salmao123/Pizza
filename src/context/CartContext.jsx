import React, { createContext, useContext } from 'react';
import { useCart } from '../hooks/useCart';

// 1. Cria o objeto Contexto
const CartContext = createContext();

// 2. Cria o Provedor (Componente que "envolve" a aplicação)
export const CartProvider = ({ children }) => {
  // Chama o hook de lógica para obter os valores
  const cart = useCart();

  return (
    // Os valores (estado e funções) são disponibilizados aqui
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
};

// 3. Hook customizado para usar o Contexto em qualquer componente
export const useCartContext = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCartContext deve ser usado dentro de um CartProvider');
  }
  return context;
};