import { db } from "../database/knex.js";
import type { CriarCargoFunc, AtualizarCargoFunc } from "../types/cargo-func.js";

class CargoFuncRepository {
    async getAll() {
        const registros = await db("cargo_func").select("*")

        return registros
    }
    async create(dados: CriarCargoFunc) {

        const [registro] = await db("cargo_func").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("cargo_func").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarCargoFunc, id: string) {
        const [registroAtualizado] = await db("cargo_func").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("cargo_func").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const cargoFuncRepository = new CargoFuncRepository()
