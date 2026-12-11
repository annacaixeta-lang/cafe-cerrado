# ☕ Café do Cerrado — Loja Temática (SPA)

Atividade 4 — Tecnologias para Interfaces de Aplicações Web (ADS · IFTM Uberaba Parque Tecnológico).

- **Site publicado:** https://cafe-cerrado.vercel.app
- **Repositório:** https://github.com/annacaixeta-lang/cafe-cerrado
- **Tema:** cafés especiais do Cerrado Mineiro (10 produtos em 3 categorias)

## Prints
![Catálogo](prints/1796955417788_image.png)
![Carrinho](prints/1796955430478_image.png)
![Celular](prints/1796955567480_image.png)
## Tecnologias

React 19 · TypeScript · Vite · React Router · Tailwind CSS v4

## Requisitos atendidos

| Requisito | Onde está |
| --- | --- |
| ≥ 4 rotas com Layout/Outlet, `/produto/:id` e 404 | `src/App.tsx`, `src/components/Layout.tsx` |
| Catálogo com busca e filtro por categoria (estado derivado) | `src/pages/Catalogo.tsx` |
| Context tipado + `useReducer` (adicionar, remover, alterar quantidade, limpar) | `src/context/` |
| Total e quantidade derivados + persistência no `localStorage` | `src/context/CarrinhoProvider.tsx` |
| Tema próprio com `@theme` e modo escuro com `dark:` | `src/index.css`, `src/components/BotaoTema.tsx` |
| Responsivo e acessível (labels, aria-label, foco visível, link de pular) | todo o projeto |
| Pastas organizadas | `pages`, `components`, `context`, `hooks`, `data`, `types` |

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera a pasta dist/
npm run preview    # testa o build localmente
```

## Publicação

Deploy na Vercel/Netlify (build: `npm run build` · saída: `dist`).
As rotas funcionam ao recarregar graças ao `vercel.json` (rewrites) e ao `public/_redirects` (Netlify).
