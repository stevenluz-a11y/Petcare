import { db } from "../database/knex.js";
import type { CriarParceiro, AtualizarParceiro } from "../types/parceiro.js";

class ParceiroRepository {
    async getAll() {
        const registros = await db("parceiros").select("*")

        return registros
    }
    async create(dados: CriarParceiro) {

        const [registro] = await db("parceiros").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("parceiros").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarParceiro, id: string) {
        const [registroAtualizado] = await db("parceiros").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("parceiros").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const parceiroRepository = new ParceiroRepository()
