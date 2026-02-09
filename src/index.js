import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { VaultProvider } from './context/VaultContext';
import { LanguageProvider } from './context/LanguageContext';
import { AIConfigProvider } from './context/AIConfigContext';
import './styles/index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AIConfigProvider>
          <VaultProvider>
            <App />
          </VaultProvider>
        </AIConfigProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
