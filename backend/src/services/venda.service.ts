import { vendaRepository } from "../repositories/venda.repository.js";
import type { CriarVenda, AtualizarVenda } from "../types/venda.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["id_item", "id_funcionario", "id_cliente", "data"]
const OBRIGATORIOS = ["id_item", "id_funcionario", "id_cliente"]

class VendaService {
    async getAll() {
        return await vendaRepository.getAll()
    }
    async create(dados: CriarVenda) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await vendaRepository.create(novo as unknown as CriarVenda)
    }
    async getById(id: string) {
        const registro = await vendaRepository.getById(id)

        if (!registro) {
            throw new AppError("Venda não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarVenda, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await vendaRepository.update(alterado as unknown as AtualizarVenda, id)

        if (!registro) {
            throw new AppError("Venda não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await vendaRepository.delete(id)

        if (!registro) {
            throw new AppError("Venda não encontrado(a)", 404)
        }
    }
}

export const vendaService = new VendaService()
