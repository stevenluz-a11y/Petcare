import { type Request, type Response } from "express"
import { coletaService } from "../services/coleta.service.js"
import type { CriarColeta, AtualizarColeta } from "../types/coleta.js";
import { tratarErro } from "../utils/erros.js"

class ColetaController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await coletaService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarColeta = req.body

        try {
            const criado = await coletaService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await coletaService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarColeta = req.body
        const id = req.params.id
        try {
            const atualizado = await coletaService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await coletaService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const coletaController = new ColetaController()
