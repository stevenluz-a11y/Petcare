import { AppError } from './erros.js'
export function filtrarCampos(origem: unknown, campos: string[]): Record<string, unknown> {
    const body = (origem ?? {}) as Record<string, unknown>
    const resultado: Record<string, unknown> = {}

    for (const campo of campos) {
        if (body[campo] !== undefined) {
            resultado[campo] = body[campo]
        }
    }

    return resultado
}

export function validarObrigatorios(dados: Record<string, unknown>, obrigatorios: string[]) {
    const faltando = obrigatorios.filter(
        (c) => dados[c] === undefined || dados[c] === null || dados[c] === ''
    )

    if (faltando.length > 0) {
        throw new AppError(`Campos obrigatórios: ${faltando.join(', ')}`, 400)
    }
}
