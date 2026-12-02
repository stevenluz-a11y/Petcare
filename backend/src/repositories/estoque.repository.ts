import { db } from "../database/knex.js";
import type { CriarEstoque, AtualizarEstoque } from "../types/estoque.js";

class EstoqueRepository {
    async getAll() {
        const registros = await db("estoque").select("*")

        return registros
    }
    async create(dados: CriarEstoque) {

        const [registro] = await db("estoque").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("estoque").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarEstoque, id: string) {
        const [registroAtualizado] = await db("estoque").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("estoque").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const estoqueRepository = new EstoqueRepository()
