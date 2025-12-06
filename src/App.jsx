import { CartProvider } from './context/CartContext';
import MenuPage from './pages/MenuPage'; // IMPORTAR O MENU PAGE

function App() {
  return (
    <CartProvider>
      <div className="app-container">
        {/* Renderiza a página do menu para visualizar os cards */}
        <MenuPage /> 
      </div>
    </CartProvider>
  );
}

export default App;