import { Link } from 'react-router'
import { real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'
import type { Produto } from '../types/produto'

export function ProdutoCard({ produto }: { produto: Produto }) {
  const { dispatch } = useCarrinho()

  return (
    <li className="flex flex-col rounded-xl border border-marca-100 bg-white p-4 shadow-sm dark:border-stone-700 dark:bg-stone-800">
      {}
      <span role="img" aria-label={produto.nome} className="text-5xl">
        {produto.emoji}
      </span>
      <span className="mt-2 text-xs uppercase tracking-wide text-marca-600 dark:text-marca-300">
        {produto.categoria}
      </span>
      <h2 className="font-titulo text-lg font-bold">
        <Link to={`/produto/${produto.id}`} className="hover:underline">
          {produto.nome}
        </Link>
      </h2>
      <p className="mt-1 font-semibold">{real(produto.preco)}</p>
      <button
        onClick={() => dispatch({ tipo: 'adicionar', produto })}
        aria-label={`Adicionar ${produto.nome} ao carrinho`}
        className="mt-auto rounded bg-marca-600 px-4 py-2 text-white hover:bg-marca-700"
      >
        Adicionar
      </button>
    </li>
  )
}
