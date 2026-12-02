import { estoqueRepository } from "../repositories/estoque.repository.js";
import type { CriarEstoque, AtualizarEstoque } from "../types/estoque.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome", "descricao", "quantidade", "valor", "dt_validade"]
const OBRIGATORIOS = ["nome", "quantidade", "valor"]

class EstoqueService {
    async getAll() {
        return await estoqueRepository.getAll()
    }
    async create(dados: CriarEstoque) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await estoqueRepository.create(novo as unknown as CriarEstoque)
    }
    async getById(id: string) {
        const registro = await estoqueRepository.getById(id)

        if (!registro) {
            throw new AppError("Item de estoque não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarEstoque, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        // já atualiza a data sozinho
        alterado.dt_att = new Date().toISOString().slice(0, 10)

        const registro = await estoqueRepository.update(alterado as unknown as AtualizarEstoque, id)

        if (!registro) {
            throw new AppError("Item de estoque não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await estoqueRepository.delete(id)

        if (!registro) {
            throw new AppError("Item de estoque não encontrado(a)", 404)
        }
    }
}

export const estoqueService = new EstoqueService()
