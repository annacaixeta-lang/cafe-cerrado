import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Carrinho } from './pages/Carrinho'
import { Catalogo } from './pages/Catalogo'
import { DetalheProduto } from './pages/DetalheProduto'
import { NaoEncontrada } from './pages/NaoEncontrada'
import { Obrigado } from './pages/Obrigado'
import { Sobre } from './pages/Sobre'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Catalogo />} />
          <Route path="/produto/:id" element={<DetalheProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/obrigado" element={<Obrigado />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
