import { NavLink, Outlet } from 'react-router'
import { useCarrinho } from '../hooks/useCarrinho'
import { BotaoTema } from './BotaoTema'

export function Layout() {
  const { quantidade } = useCarrinho()

  const ativo = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'font-bold underline underline-offset-4' : 'hover:underline'

  return (
    <>
      {}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:p-2 focus:text-black"
      >
        Pular para o conteúdo
      </a>

      <header className="bg-marca-700 text-white dark:bg-stone-800">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 p-4"
        >
          <span className="mr-auto font-titulo text-xl font-bold">☕ Café do Cerrado</span>
          <NavLink to="/" end className={ativo}>
            Catálogo
          </NavLink>
          <NavLink to="/sobre" className={ativo}>
            Sobre
          </NavLink>
          <NavLink to="/carrinho" className={ativo}>
            Carrinho ({quantidade})
          </NavLink>
          <BotaoTema />
        </nav>
      </header>

      <main id="conteudo" className="mx-auto max-w-5xl p-4 sm:p-6">
        <Outlet /> {}
      </main>

      <footer className="mx-auto max-w-5xl p-6 text-center text-sm text-marca-600 dark:text-stone-400">
        Café do Cerrado
      </footer>
    </>
  )
}
