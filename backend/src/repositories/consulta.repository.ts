import { db } from "../database/knex.js";
import type { CriarConsulta, AtualizarConsulta } from "../types/consulta.js";

class ConsultaRepository {
    async getAll() {
        const registros = await db("consultas").select("*")

        return registros
    }
    async create(dados: CriarConsulta) {

        const [registro] = await db("consultas").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("consultas").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarConsulta, id: string) {
        const [registroAtualizado] = await db("consultas").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("consultas").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const consultaRepository = new ConsultaRepository()
