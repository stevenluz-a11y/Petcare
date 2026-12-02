import { coletaRepository } from "../repositories/coleta.repository.js";
import type { CriarColeta, AtualizarColeta } from "../types/coleta.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["dt_coleta", "endereco", "id_cliente", "id_animal"]
const OBRIGATORIOS = ["endereco", "id_cliente", "id_animal"]

class ColetaService {
    async getAll() {
        return await coletaRepository.getAll()
    }
    async create(dados: CriarColeta) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await coletaRepository.create(novo as unknown as CriarColeta)
    }
    async getById(id: string) {
        const registro = await coletaRepository.getById(id)

        if (!registro) {
            throw new AppError("Coleta não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarColeta, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await coletaRepository.update(alterado as unknown as AtualizarColeta, id)

        if (!registro) {
            throw new AppError("Coleta não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await coletaRepository.delete(id)

        if (!registro) {
            throw new AppError("Coleta não encontrado(a)", 404)
        }
    }
}

export const coletaService = new ColetaService()
