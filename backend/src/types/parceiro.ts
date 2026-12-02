export interface Parceiro {
    id: string
    nome: string
}

export interface CriarParceiro {
    nome: string
}

export type AtualizarParceiro = Partial<CriarParceiro>
