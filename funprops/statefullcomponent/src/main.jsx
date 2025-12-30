import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CounterApplication from './CounterApplication.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <CounterApplication/>
  </StrictMode>,
)
