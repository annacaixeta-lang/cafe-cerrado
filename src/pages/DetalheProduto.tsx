import { Link, useParams } from 'react-router'
import { produtos, real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'

export function DetalheProduto() {
  const { id } = useParams()
  const { dispatch, estado } = useCarrinho()
  const produto = produtos.find((p) => p.id === Number(id))

  if (!produto) {
    return (
      <div>
        <p>Produto não encontrado.</p>
        <Link to="/" className="underline">
          Voltar ao catálogo
        </Link>
      </div>
    )
  }

  const noCarrinho = estado.itens.find((i) => i.produto.id === produto.id)?.quantidade ?? 0

  return (
    <article>
      <Link to="/" className="text-sm underline">
        ← Voltar ao catálogo
      </Link>
      <div className="mt-4 flex flex-col gap-6 sm:flex-row">
        <span role="img" aria-label={produto.nome} className="text-8xl sm:text-9xl">
          {produto.emoji}
        </span>
        <div>
          <p className="text-xs uppercase tracking-wide text-marca-600 dark:text-marca-300">
            {produto.categoria}
          </p>
          <h1 className="font-titulo text-3xl font-bold">{produto.nome}</h1>
          <p className="mt-2 text-2xl font-semibold">{real(produto.preco)}</p>
          <p className="mt-3 max-w-prose">{produto.descricao}</p>
          <button
            onClick={() => dispatch({ tipo: 'adicionar', produto })}
            className="mt-4 rounded bg-marca-600 px-4 py-2 text-white hover:bg-marca-700"
          >
            Adicionar ao carrinho
          </button>
          {noCarrinho > 0 && (
            <p aria-live="polite" className="mt-2 text-sm">
              {noCarrinho} unidade(s) no carrinho.{' '}
              <Link to="/carrinho" className="underline">
                Ver carrinho
              </Link>
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
