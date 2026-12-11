import { Link } from 'react-router'

export function NaoEncontrada() {
  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold">404 — Página não encontrada</h1>
      <p className="mt-4">O endereço que você tentou acessar não existe.</p>
      <Link to="/" className="mt-2 inline-block underline">
        Voltar ao catálogo
      </Link>
    </section>
  )
}
