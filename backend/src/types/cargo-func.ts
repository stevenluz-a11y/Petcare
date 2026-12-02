export interface CargoFunc {
    id: string
    nome: string
}

export interface CriarCargoFunc {
    nome: string
}

export type AtualizarCargoFunc = Partial<CriarCargoFunc>
