import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/animation.css';
import './styles/visual-novel.css';
import './styles/pages.css';

if (import.meta.env.DEV) {
  import('./utils/validateData.js').then(({ validateData }) => validateData());
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
