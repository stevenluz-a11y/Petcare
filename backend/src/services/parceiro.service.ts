import { parceiroRepository } from "../repositories/parceiro.repository.js";
import type { CriarParceiro, AtualizarParceiro } from "../types/parceiro.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome"]
const OBRIGATORIOS = ["nome"]

class ParceiroService {
    async getAll() {
        return await parceiroRepository.getAll()
    }
    async create(dados: CriarParceiro) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await parceiroRepository.create(novo as unknown as CriarParceiro)
    }
    async getById(id: string) {
        const registro = await parceiroRepository.getById(id)

        if (!registro) {
            throw new AppError("Parceiro não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarParceiro, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await parceiroRepository.update(alterado as unknown as AtualizarParceiro, id)

        if (!registro) {
            throw new AppError("Parceiro não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await parceiroRepository.delete(id)

        if (!registro) {
            throw new AppError("Parceiro não encontrado(a)", 404)
        }
    }
}

export const parceiroService = new ParceiroService()
