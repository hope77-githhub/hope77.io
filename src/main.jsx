import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import freshen from './utils/freshen';

if (import.meta.env.PROD) freshen();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
