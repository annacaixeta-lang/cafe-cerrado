import { useState } from 'react'
import { ProdutoCard } from '../components/ProdutoCard'
import { categorias, produtos } from '../data/produtos'

export function Catalogo() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todas')

  const filtrados = produtos.filter(
    (p) =>
      (categoria === 'Todas' || p.categoria === categoria) &&
      p.nome.toLowerCase().includes(busca.trim().toLowerCase()),
  )

  const campo =
    'rounded border border-marca-300 bg-white px-3 py-2 dark:border-stone-600 dark:bg-stone-800'

  return (
    <section>
      <h1 className="font-titulo text-3xl font-bold">Nossos cafés</h1>
      <p className="mt-1 text-marca-600 dark:text-stone-400">
        Cafés especiais do Cerrado Mineiro, direto do produtor.
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 flex-col">
          <label htmlFor="busca" className="mb-1 text-sm font-semibold">
            Buscar produto
          </label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex.: bourbon, moedor..."
            className={campo}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="categoria" className="mb-1 text-sm font-semibold">
            Categoria
          </label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className={campo}
          >
            <option>Todas</option>
            {categorias.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <p aria-live="polite" className="mt-4 text-sm">
        {filtrados.length} produto(s) encontrado(s)
      </p>

      {filtrados.length === 0 ? (
        <p className="mt-6">Nenhum produto encontrado. Tente outra busca.</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((p) => (
            <ProdutoCard key={p.id} produto={p} />
          ))}
        </ul>
      )}
    </section>
  )
}
