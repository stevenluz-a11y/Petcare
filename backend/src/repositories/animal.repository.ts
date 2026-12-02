import { db } from "../database/knex.js";
import type { CriarAnimal, AtualizarAnimal } from "../types/animal.js";

class AnimalRepository {
    async getAll() {
        const registros = await db("animais").select("*")

        return registros
    }
    async create(dados: CriarAnimal) {

        const [registro] = await db("animais").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("animais").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarAnimal, id: string) {
        const [registroAtualizado] = await db("animais").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("animais").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const animalRepository = new AnimalRepository()
