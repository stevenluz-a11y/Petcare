import { db } from "../database/knex.js";
import type { CriarColeta, AtualizarColeta } from "../types/coleta.js";

class ColetaRepository {
    async getAll() {
        const registros = await db("coletas").select("*")

        return registros
    }
    async create(dados: CriarColeta) {

        const [registro] = await db("coletas").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("coletas").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarColeta, id: string) {
        const [registroAtualizado] = await db("coletas").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("coletas").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const coletaRepository = new ColetaRepository()
