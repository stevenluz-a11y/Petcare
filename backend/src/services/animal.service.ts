import { animalRepository } from "../repositories/animal.repository.js";
import type { CriarAnimal, AtualizarAnimal } from "../types/animal.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome"]
const OBRIGATORIOS = ["nome"]

class AnimalService {
    async getAll() {
        return await animalRepository.getAll()
    }
    async create(dados: CriarAnimal) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await animalRepository.create(novo as unknown as CriarAnimal)
    }
    async getById(id: string) {
        const registro = await animalRepository.getById(id)

        if (!registro) {
            throw new AppError("Animal não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarAnimal, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await animalRepository.update(alterado as unknown as AtualizarAnimal, id)

        if (!registro) {
            throw new AppError("Animal não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await animalRepository.delete(id)

        if (!registro) {
            throw new AppError("Animal não encontrado(a)", 404)
        }
    }
}

export const animalService = new AnimalService()
