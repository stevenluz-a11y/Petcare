import { consultaRepository } from "../repositories/consulta.repository.js";
import type { CriarConsulta, AtualizarConsulta } from "../types/consulta.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["data", "id_animal", "id_medico", "id_servico"]
const OBRIGATORIOS = ["data", "id_animal", "id_medico", "id_servico"]

class ConsultaService {
    async getAll() {
        return await consultaRepository.getAll()
    }
    async create(dados: CriarConsulta) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await consultaRepository.create(novo as unknown as CriarConsulta)
    }
    async getById(id: string) {
        const registro = await consultaRepository.getById(id)

        if (!registro) {
            throw new AppError("Consulta não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarConsulta, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await consultaRepository.update(alterado as unknown as AtualizarConsulta, id)

        if (!registro) {
            throw new AppError("Consulta não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await consultaRepository.delete(id)

        if (!registro) {
            throw new AppError("Consulta não encontrado(a)", 404)
        }
    }
}

export const consultaService = new ConsultaService()
