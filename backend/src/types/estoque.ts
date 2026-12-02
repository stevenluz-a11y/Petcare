export interface Estoque {
    id: string
    nome: string
    descricao?: string | null
    quantidade: number
    valor: number
    dt_validade?: string | null
}

export interface CriarEstoque {
    nome: string
    descricao?: string
    quantidade: number
    valor: number
    dt_validade?: string
}

export type AtualizarEstoque = Partial<CriarEstoque> & { dt_att?: string }
