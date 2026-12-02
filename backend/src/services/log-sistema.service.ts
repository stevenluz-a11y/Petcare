import { logSistemaRepository } from "../repositories/log-sistema.repository.js";
import type { CriarLogSistema, AtualizarLogSistema } from "../types/log-sistema.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["op_realizada", "descricao", "id_funcionario"]
const OBRIGATORIOS = ["op_realizada", "descricao", "id_funcionario"]

class LogSistemaService {
    async getAll() {
        return await logSistemaRepository.getAll()
    }
    async create(dados: CriarLogSistema) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await logSistemaRepository.create(novo as unknown as CriarLogSistema)
    }
    async getById(id: string) {
        const registro = await logSistemaRepository.getById(id)

        if (!registro) {
            throw new AppError("Log não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarLogSistema, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await logSistemaRepository.update(alterado as unknown as AtualizarLogSistema, id)

        if (!registro) {
            throw new AppError("Log não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await logSistemaRepository.delete(id)

        if (!registro) {
            throw new AppError("Log não encontrado(a)", 404)
        }
    }
}

export const logSistemaService = new LogSistemaService()
