export type Categoria = 'Grãos' | 'Moídos' | 'Acessórios'

export type Produto = {
  id: number
  nome: string
  preco: number
  categoria: Categoria
  descricao: string
  emoji: string
}
