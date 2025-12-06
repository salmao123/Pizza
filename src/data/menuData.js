export const menuData = [
  {
    id: 1,
    category: 'Pizzas Clássicas',
    name: 'Margherita',
    description: 'Molho de tomate fresco, muçarela de búfala, manjericão e azeite extra virgem.',
    image: '/assets/images/pizza-margherita.jpg',
    isPromotion: true,
    basePrice: 48.00,
    options: {
      size: [ // Tamanhos afetam o preço por um multiplicador
        { name: 'Média (30cm)', multiplier: 1.0, default: true },
        { name: 'Grande (35cm)', multiplier: 1.25 },
      ],
      crust: [ // Borda Recheada (Preço Fixo adicional)
        { name: 'Tradicional', price: 0.00, default: true },
        { name: 'Recheada com Catupiry', price: 12.00 },
        { name: 'Recheada com Cheddar', price: 15.00 },
      ],
      extras: [ // Adicionais (Checkboxes)
        { name: 'Tomate Cereja Extra', price: 5.00, id: 'extra-1' },
        { name: 'Parmesão Ralado', price: 7.00, id: 'extra-2' },
      ]
    }
  },
  {
    id: 2,
    category: 'Pizzas Especiais',
    name: 'Calabresa Gourmet',
    description: 'Calabresa artesanal, cebola roxa caramelizada, muçarela e pimenta calabresa.',
    image: '/assets/images/pizza-calabresa-gourmet.jpg',
    isPromotion: false,
    basePrice: 62.00,
    options: {
      size: [
        { name: 'Média (30cm)', multiplier: 1.0, default: true },
        { name: 'Grande (35cm)', multiplier: 1.25 },
      ],
      crust: [
        { name: 'Tradicional', price: 0.00, default: true },
        { name: 'Recheada com Catupiry', price: 12.00 },
      ],
      extras: [
        { name: 'Queijo Extra', price: 8.00, id: 'extra-3' },
      ]
    }
  },
  {
    id: 3,
    category: 'Bebidas',
    name: 'Coca-Cola 2L',
    description: 'Refrigerante Coca-Cola 2 litros.',
    image: '/assets/images/coca-cola.jpg',
    isPromotion: true,
    basePrice: 15.00,
    options: null // Item sem opções configuráveis
  },
  {
    id: 4,
    category: 'Sobremesas',
    name: 'Pizza de Brigadeiro',
    description: 'Chocolate cremoso, granulado e morangos frescos.',
    image: '/assets/images/pizza-brigadeiro.jpg',
    isPromotion: false,
    basePrice: 55.00,
    options: {
      size: [
        { name: 'Único (30cm)', multiplier: 1.0, default: true },
      ],
      crust: null, // Sobremesa não tem borda recheada
      extras: null
    }
  }
];