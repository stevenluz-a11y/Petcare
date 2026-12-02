import { db } from "../database/knex.js";
import type { CriarAumigo, AtualizarAumigo } from "../types/aumigo.js";

class AumigoRepository {
    async getAll() {
        const registros = await db("aumigo").select("*")

        return registros
    }
    async create(dados: CriarAumigo) {

        const [registro] = await db("aumigo").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("aumigo").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarAumigo, id: string) {
        const [registroAtualizado] = await db("aumigo").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("aumigo").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const aumigoRepository = new AumigoRepository()
