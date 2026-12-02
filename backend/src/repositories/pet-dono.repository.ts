import { db } from "../database/knex.js";
import type { CriarPetDono, AtualizarPetDono } from "../types/pet-dono.js";

class PetDonoRepository {
    async getAll() {
        const registros = await db("pet_dono").select("*")

        return registros
    }
    async create(dados: CriarPetDono) {

        const [registro] = await db("pet_dono").insert(dados).returning("*")

        return registro
    }
    async getById(id: string) {
        const [registro] = await db("pet_dono").where({ id }).select("*")
        return registro
    }
    async update(dados: AtualizarPetDono, id: string) {
        const [registroAtualizado] = await db("pet_dono").where({ id }).update(dados).returning("*")

        return registroAtualizado
    }
    async delete(id: string) {
        const [registroDeletado] = await db("pet_dono").where({ id }).delete().returning("*")

        return registroDeletado
    }
}

export const petDonoRepository = new PetDonoRepository()
