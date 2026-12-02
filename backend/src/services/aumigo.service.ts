import { aumigoRepository } from "../repositories/aumigo.repository.js";
import type { CriarAumigo, AtualizarAumigo } from "../types/aumigo.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["dt_inicio", "dt_fim", "status", "id_parceiro"]
const OBRIGATORIOS = ["status", "id_parceiro"]

class AumigoService {
    async getAll() {
        return await aumigoRepository.getAll()
    }
    async create(dados: CriarAumigo) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await aumigoRepository.create(novo as unknown as CriarAumigo)
    }
    async getById(id: string) {
        const registro = await aumigoRepository.getById(id)

        if (!registro) {
            throw new AppError("Aumigo não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarAumigo, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await aumigoRepository.update(alterado as unknown as AtualizarAumigo, id)

        if (!registro) {
            throw new AppError("Aumigo não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await aumigoRepository.delete(id)

        if (!registro) {
            throw new AppError("Aumigo não encontrado(a)", 404)
        }
    }
}

export const aumigoService = new AumigoService()
