import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// CSP-safe non-blocking Google Fonts activation (avoids inline onload handler)
const fontsLink = document.getElementById('google-fonts-css');
if (fontsLink) {
  if (fontsLink.sheet) {
    fontsLink.media = 'all';
  } else {
    fontsLink.addEventListener('load', () => {
      fontsLink.media = 'all';
    }, { once: true });
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
