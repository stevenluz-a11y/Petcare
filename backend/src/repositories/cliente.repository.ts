import { db } from "../database/knex.js";
import type { CriarCliente, AtualizarCliente } from "../types/cliente.js";

class ClienteRepository {
    async getAll() {
        const registros = await db("clientes").select("*")

        return registros
    }
    async create(dados: CriarCliente) {

        const [registro] = await db("clientes").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("clientes").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarCliente, id: string) {
        const [registroAtualizado] = await db("clientes").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("clientes").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const clienteRepository = new ClienteRepository()
