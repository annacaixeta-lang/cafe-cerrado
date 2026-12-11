import { Link, useNavigate } from 'react-router'
import { real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'

export function Carrinho() {
  const { estado, dispatch, total, quantidade } = useCarrinho()
  const navigate = useNavigate()

  function finalizar() {
    dispatch({ tipo: 'limpar' })
    navigate('/obrigado')
  }

  if (estado.itens.length === 0) {
    return (
      <section>
        <h1 className="font-titulo text-3xl font-bold">Carrinho</h1>
        <p className="mt-4">Seu carrinho está vazio.</p>
        <Link to="/" className="underline">
          Ver o catálogo
        </Link>
      </section>
    )
  }

  const botaoQtd =
    'h-8 w-8 rounded bg-marca-100 text-lg text-marca-900 hover:bg-marca-300 disabled:opacity-40 dark:bg-stone-700 dark:text-white'

  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold">Carrinho</h1>
      <ul className="mt-4 divide-y divide-marca-100 dark:divide-stone-700">
        {estado.itens.map(({ produto, quantidade: qtd }) => (
          <li key={produto.id} className="flex flex-wrap items-center gap-3 py-3">
            <span role="img" aria-label={produto.nome} className="text-3xl">
              {produto.emoji}
            </span>
            <div className="min-w-40 flex-1">
              <Link to={`/produto/${produto.id}`} className="font-semibold hover:underline">
                {produto.nome}
              </Link>
              <p className="text-sm">{real(produto.preco)} cada</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                className={botaoQtd}
                disabled={qtd <= 1}
                aria-label={`Diminuir quantidade de ${produto.nome}`}
                onClick={() =>
                  dispatch({ tipo: 'alterarQuantidade', id: produto.id, quantidade: qtd - 1 })
                }
              >
                −
              </button>
              <span aria-live="polite" className="w-6 text-center">
                {qtd}
              </span>
              <button
                className={botaoQtd}
                aria-label={`Aumentar quantidade de ${produto.nome}`}
                onClick={() =>
                  dispatch({ tipo: 'alterarQuantidade', id: produto.id, quantidade: qtd + 1 })
                }
              >
                +
              </button>
            </div>

            <p className="w-24 text-right font-semibold">{real(produto.preco * qtd)}</p>
            <button
              onClick={() => dispatch({ tipo: 'remover', id: produto.id })}
              aria-label={`Remover ${produto.nome}`}
              className="rounded px-2 py-1 text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-stone-700"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-right text-xl font-bold">
        {quantidade} item(ns) · Total: {real(total)}
      </p>

      <div className="mt-4 flex flex-wrap justify-end gap-3">
        <button
          onClick={() => dispatch({ tipo: 'limpar' })}
          className="rounded border border-marca-600 px-4 py-2 hover:bg-marca-100 dark:border-marca-300 dark:hover:bg-stone-700"
        >
          Esvaziar carrinho
        </button>
        <button
          onClick={finalizar}
          className="rounded bg-marca-600 px-4 py-2 text-white hover:bg-marca-700"
        >
          Finalizar compra
        </button>
      </div>
    </section>
  )
}
