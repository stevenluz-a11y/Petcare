import { type Request, type Response } from "express"
import { animalService } from "../services/animal.service.js"
import type { CriarAnimal, AtualizarAnimal } from "../types/animal.js";
import { tratarErro } from "../utils/erros.js"

class AnimalController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await animalService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarAnimal = req.body

        try {
            const criado = await animalService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await animalService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarAnimal = req.body
        const id = req.params.id
        try {
            const atualizado = await animalService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await animalService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const animalController = new AnimalController()
