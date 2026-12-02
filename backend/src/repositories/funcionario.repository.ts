import { db } from "../database/knex.js";
import type { CriarFuncionario, AtualizarFuncionario } from "../types/funcionario.js";

class FuncionarioRepository {
    async getAll() {
        const registros = await db("funcionarios").select("*")

        return registros
    }
    async create(dados: CriarFuncionario) {

        const [registro] = await db("funcionarios").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("funcionarios").where({ id }).select("*")
        return registro
    }
    async getByEmail(email: string) {
        const [registro] = await db("funcionarios").where({ email }).select("*")
        return registro
    }
    async update(dados: AtualizarFuncionario, id: string) {
        const [registroAtualizado] = await db("funcionarios").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("funcionarios").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const funcionarioRepository = new FuncionarioRepository()
