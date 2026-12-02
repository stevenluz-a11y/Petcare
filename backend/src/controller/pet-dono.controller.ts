import { type Request, type Response } from "express"
import { petDonoService } from "../services/pet-dono.service.js"
import type { CriarPetDono, AtualizarPetDono } from "../types/pet-dono.js";
import { tratarErro } from "../utils/erros.js"

class PetDonoController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await petDonoService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarPetDono = req.body

        try {
            const criado = await petDonoService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await petDonoService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarPetDono = req.body
        const id = req.params.id
        try {
            const atualizado = await petDonoService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await petDonoService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const petDonoController = new PetDonoController()
