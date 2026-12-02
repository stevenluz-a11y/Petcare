import { registroPontoRepository } from "../repositories/registro-ponto.repository.js";
import type { CriarRegistroPonto, AtualizarRegistroPonto } from "../types/registro-ponto.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["data", "id_funcionario"]
const OBRIGATORIOS = ["data", "id_funcionario"]

class RegistroPontoService {
    async getAll() {
        return await registroPontoRepository.getAll()
    }
    async create(dados: CriarRegistroPonto) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await registroPontoRepository.create(novo as unknown as CriarRegistroPonto)
    }
    async getById(id: string) {
        const registro = await registroPontoRepository.getById(id)

        if (!registro) {
            throw new AppError("Registro de ponto não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarRegistroPonto, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await registroPontoRepository.update(alterado as unknown as AtualizarRegistroPonto, id)

        if (!registro) {
            throw new AppError("Registro de ponto não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await registroPontoRepository.delete(id)

        if (!registro) {
            throw new AppError("Registro de ponto não encontrado(a)", 404)
        }
    }
}

export const registroPontoService = new RegistroPontoService()
