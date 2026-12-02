export interface Funcionario {
    id: string
    nome: string
    email: string
    senha: string
    id_cargo?: string | null
}

export interface CriarFuncionario {
    nome: string
    email: string
    senha: string
    id_cargo?: string
}

export type AtualizarFuncionario = Partial<CriarFuncionario>
