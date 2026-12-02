import { db } from "../database/knex.js";
import type { CriarFrota, AtualizarFrota } from "../types/frota.js";

class FrotaRepository {
    async getAll() {
        const registros = await db("frotas").select("*")

        return registros
    }
    async create(dados: CriarFrota) {

        const [registro] = await db("frotas").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("frotas").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarFrota, id: string) {
        const [registroAtualizado] = await db("frotas").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("frotas").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const frotaRepository = new FrotaRepository()
