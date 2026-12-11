import { useEffect, useState } from 'react'

export function BotaoTema() {
  const [escuro, setEscuro] = useState(() => localStorage.getItem('tema') === 'escuro')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', escuro)
    localStorage.setItem('tema', escuro ? 'escuro' : 'claro')
  }, [escuro])

  return (
    <button
      onClick={() => setEscuro((e) => !e)}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      className="rounded-full bg-marca-100 px-3 py-1 text-marca-900 hover:bg-marca-300 dark:bg-stone-700 dark:text-white dark:hover:bg-stone-600"
    >
      {escuro ? '☀️ Claro' : '🌙 Escuro'}
    </button>
  )
}
