import { type Request, type Response } from "express"
import { vendaService } from "../services/venda.service.js"
import type { CriarVenda, AtualizarVenda } from "../types/venda.js";
import { tratarErro } from "../utils/erros.js"

class VendaController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await vendaService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarVenda = req.body

        try {
            const criado = await vendaService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await vendaService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarVenda = req.body
        const id = req.params.id
        try {
            const atualizado = await vendaService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await vendaService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const vendaController = new VendaController()
