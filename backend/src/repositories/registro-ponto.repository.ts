import { db } from "../database/knex.js";
import type { CriarRegistroPonto, AtualizarRegistroPonto } from "../types/registro-ponto.js";

class RegistroPontoRepository {
    async getAll() {
        const registros = await db("registro_ponto").select("*")

        return registros
    }
    async create(dados: CriarRegistroPonto) {

        const [registro] = await db("registro_ponto").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("registro_ponto").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarRegistroPonto, id: string) {
        const [registroAtualizado] = await db("registro_ponto").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("registro_ponto").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const registroPontoRepository = new RegistroPontoRepository()
