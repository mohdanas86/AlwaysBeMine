import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Activate deferred Google Fonts stylesheet without render-blocking initial paint
const fontsLink = document.getElementById('google-fonts');
if (fontsLink) {
  fontsLink.media = 'all';
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
