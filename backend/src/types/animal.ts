export interface Animal {
    id: string
    nome: string
}

export interface CriarAnimal {
    nome: string
}

export type AtualizarAnimal = Partial<CriarAnimal>
