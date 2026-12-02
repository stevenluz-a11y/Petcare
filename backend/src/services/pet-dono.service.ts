import { petDonoRepository } from "../repositories/pet-dono.repository.js";
import type { CriarPetDono, AtualizarPetDono } from "../types/pet-dono.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["id_animal", "id_cliente"]
const OBRIGATORIOS = ["id_animal", "id_cliente"]

class PetDonoService {
    async getAll() {
        return await petDonoRepository.getAll()
    }
    async create(dados: CriarPetDono) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await petDonoRepository.create(novo as unknown as CriarPetDono)
    }
    async getById(id: string) {
        const registro = await petDonoRepository.getById(id)

        if (!registro) {
            throw new AppError("Vínculo pet/dono não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarPetDono, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await petDonoRepository.update(alterado as unknown as AtualizarPetDono, id)

        if (!registro) {
            throw new AppError("Vínculo pet/dono não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await petDonoRepository.delete(id)

        if (!registro) {
            throw new AppError("Vínculo pet/dono não encontrado(a)", 404)
        }
    }
}

export const petDonoService = new PetDonoService()
