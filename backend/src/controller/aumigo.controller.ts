import { type Request, type Response } from "express"
import { aumigoService } from "../services/aumigo.service.js"
import type { CriarAumigo, AtualizarAumigo } from "../types/aumigo.js";
import { tratarErro } from "../utils/erros.js"

class AumigoController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await aumigoService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarAumigo = req.body

        try {
            const criado = await aumigoService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await aumigoService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarAumigo = req.body
        const id = req.params.id
        try {
            const atualizado = await aumigoService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await aumigoService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const aumigoController = new AumigoController()
