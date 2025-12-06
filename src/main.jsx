import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// Importação do seu CSS global (que criaremos em breve)
import './assets/styles/index.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);