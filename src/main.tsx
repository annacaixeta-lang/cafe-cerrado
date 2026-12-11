import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { CarrinhoProvider } from './context/CarrinhoProvider'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Qualquer componente dentro do Provider pode chamar useCarrinho() */}
    <CarrinhoProvider>
      <App />
    </CarrinhoProvider>
  </StrictMode>,
)
