export interface Servico {
    id: string
    nome: string
}

export interface CriarServico {
    nome: string
}

export type AtualizarServico = Partial<CriarServico>
