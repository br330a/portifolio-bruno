import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { legacyDestination } from './data/routes.js'

const destination = legacyDestination(window.location.pathname, window.location.hash)
if (destination) {
  window.location.replace(destination)
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
