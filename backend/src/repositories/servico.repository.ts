import { db } from "../database/knex.js";
import type { CriarServico, AtualizarServico } from "../types/servico.js";

class ServicoRepository {
    async getAll() {
        const registros = await db("servicos").select("*")

        return registros
    }
    async create(dados: CriarServico) {

        const [registro] = await db("servicos").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("servicos").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarServico, id: string) {
        const [registroAtualizado] = await db("servicos").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("servicos").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const servicoRepository = new ServicoRepository()
