import { type Request, type Response } from "express"
import { frotaService } from "../services/frota.service.js"
import type { CriarFrota, AtualizarFrota } from "../types/frota.js";
import { tratarErro } from "../utils/erros.js"

class FrotaController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await frotaService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarFrota = req.body

        try {
            const criado = await frotaService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await frotaService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarFrota = req.body
        const id = req.params.id
        try {
            const atualizado = await frotaService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await frotaService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const frotaController = new FrotaController()
