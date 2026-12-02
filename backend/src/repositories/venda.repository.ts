import { db } from "../database/knex.js";
import type { CriarVenda, AtualizarVenda } from "../types/venda.js";

class VendaRepository {
    async getAll() {
        const registros = await db("vendas").select("*")

        return registros
    }
    async create(dados: CriarVenda) {

        const [registro] = await db("vendas").insert(dados).returning("*")
        
        return registro
    }
    async getById(id: string) {
        const [registro] = await db("vendas").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarVenda, id: string) {
        const [registroAtualizado] = await db("vendas").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("vendas").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const vendaRepository = new VendaRepository()
