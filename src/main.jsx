import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GithubProvider } from './context/GithubContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GithubProvider>
      <App />
    </GithubProvider>
  </StrictMode>,
);
