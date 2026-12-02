import { type Response } from 'express'

export class AppError extends Error {
    status: number

    constructor(message: string, status = 400) {
        super(message)
        this.status = status
    }
}
export function tratarErro(res: Response, error: unknown): void {
    if (error instanceof AppError) {
        res.status(error.status).json({ message: error.message })
        return
    }

    const code = (error as { code?: string } | null)?.code

    if (code === '22P02' || code === '22007') {
        res.status(400).json({ message: 'Valor em formato inválido (id deve ser uuid, datas AAAA-MM-DD)' })
        return
    }
    if (code === '23502') {
        res.status(400).json({ message: 'Campo obrigatório ausente' })
        return
    }
    if (code === '23503') {
        res.status(409).json({ message: 'Registro relacionado não existe ou ainda está em uso' })
        return
    }
    if (code === '23505') {
        res.status(409).json({ message: 'Já existe um registro com esse valor' })
        return
    }

    console.error(error)
    res.status(500).json({ message: 'Erro interno' })
}
