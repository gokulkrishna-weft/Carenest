import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/pages.css'
import './styles/pages2.css'
import './styles/sales.css'
import './styles/home.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Tell the preloader in index.html that the first screen has been painted.
requestAnimationFrame(() => {
  requestAnimationFrame(() => window.dispatchEvent(new Event('carenest:ready')))
})
