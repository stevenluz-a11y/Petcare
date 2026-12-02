import { type Request, type Response } from "express"
import { parceiroService } from "../services/parceiro.service.js"
import type { CriarParceiro, AtualizarParceiro } from "../types/parceiro.js";
import { tratarErro } from "../utils/erros.js"

class ParceiroController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await parceiroService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarParceiro = req.body

        try {
            const criado = await parceiroService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await parceiroService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarParceiro = req.body
        const id = req.params.id
        try {
            const atualizado = await parceiroService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await parceiroService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const parceiroController = new ParceiroController()
