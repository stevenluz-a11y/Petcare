import { db } from "../database/knex.js";
import type { CriarLogSistema, AtualizarLogSistema } from "../types/log-sistema.js";

class LogSistemaRepository {
    async getAll() {
        const registros = await db("logs_sistema").select("*")

        return registros
    }
    async create(dados: CriarLogSistema) {

        const [registro] = await db("logs_sistema").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("logs_sistema").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarLogSistema, id: string) {
        const [registroAtualizado] = await db("logs_sistema").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("logs_sistema").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const logSistemaRepository = new LogSistemaRepository()
