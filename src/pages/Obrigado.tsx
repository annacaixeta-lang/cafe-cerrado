import { Link } from 'react-router'

export function Obrigado() {
  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold">Obrigado pela compra! 🎉</h1>
      <p className="mt-4">Seu pedido foi registrado (simulação). Seu carrinho foi esvaziado.</p>
      <Link to="/" className="mt-2 inline-block underline">
        Continuar comprando
      </Link>
    </section>
  )
}
