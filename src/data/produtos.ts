import type { Categoria, Produto } from '../types/produto'

export const categorias: Categoria[] = ['Grãos', 'Moídos', 'Acessórios']

export const produtos: Produto[] = [
  {
    id: 1,
    nome: 'Café Bourbon Amarelo 250g (grãos)',
    preco: 42.9,
    categoria: 'Grãos',
    descricao:
      'Torra média, notas de caramelo e chocolate ao leite. Cultivado em altitude no Cerrado Mineiro.',
    emoji: '☕',
  },
  {
    id: 2,
    nome: 'Café Catuaí Vermelho 250g (grãos)',
    preco: 39.9,
    categoria: 'Grãos',
    descricao: 'Doce e equilibrado, com acidez suave de frutas amarelas. Ideal para o dia a dia.',
    emoji: '🫘',
  },
  {
    id: 3,
    nome: 'Café Microlote Natural 250g (grãos)',
    preco: 64.9,
    categoria: 'Grãos',
    descricao:
      'Secagem natural em terreiro. Notas de frutas vermelhas e mel. Pontuação SCA 86.',
    emoji: '🌱',
  },
  {
    id: 4,
    nome: 'Café Tradicional 500g (moído)',
    preco: 31.5,
    categoria: 'Moídos',
    descricao: 'Moagem média, ótimo para coador de pano e de papel. Sabor encorpado.',
    emoji: '🟤',
  },
  {
    id: 5,
    nome: 'Café Extraforte 500g (moído)',
    preco: 34.9,
    categoria: 'Moídos',
    descricao: 'Torra escura e intensa para quem gosta de café bem forte e cremoso.',
    emoji: '🔥',
  },
  {
    id: 6,
    nome: 'Café Descafeinado 250g (moído)',
    preco: 37.0,
    categoria: 'Moídos',
    descricao: 'Descafeinação natural por água. Todo o sabor, sem a cafeína.',
    emoji: '🌙',
  },
  {
    id: 7,
    nome: 'Coador de Pano Artesanal',
    preco: 18.9,
    categoria: 'Acessórios',
    descricao: 'Feito à mão em algodão cru, com cabo de madeira. Lavável e reutilizável.',
    emoji: '🧺',
  },
  {
    id: 8,
    nome: 'Moedor Manual de Cerâmica',
    preco: 129.0,
    categoria: 'Acessórios',
    descricao: 'Moedor com regulagem de moagem, do espresso à prensa francesa.',
    emoji: '⚙️',
  },
  {
    id: 9,
    nome: 'Caneca de Barro 300ml',
    preco: 45.0,
    categoria: 'Acessórios',
    descricao: 'Artesanato mineiro, mantém o café aquecido por mais tempo.',
    emoji: '🏺',
  },
  {
    id: 10,
    nome: 'Prensa Francesa 600ml',
    preco: 89.9,
    categoria: 'Acessórios',
    descricao: 'Vidro borossilicato e filtro de aço inox. Prepara até 4 xícaras.',
    emoji: '🫖',
  },
]

// Formata número como moeda brasileira: 42.9 -> "R$ 42,90"
const formatador = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})
export const real = (valor: number) => formatador.format(valor)
