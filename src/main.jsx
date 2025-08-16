import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StarknetProvider } from '../contexts/Starknet.jsx'

createRoot(document.getElementById('root')).render(
  <StarknetProvider>
  <StrictMode>
    <App /> 
  </StrictMode>
  </StarknetProvider>
)
