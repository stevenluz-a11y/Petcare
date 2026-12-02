import { type Request, type Response } from "express"
import { estoqueService } from "../services/estoque.service.js"
import type { CriarEstoque, AtualizarEstoque } from "../types/estoque.js";
import { tratarErro } from "../utils/erros.js"

class EstoqueController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await estoqueService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarEstoque = req.body

        try {
            const criado = await estoqueService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await estoqueService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarEstoque = req.body
        const id = req.params.id
        try {
            const atualizado = await estoqueService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await estoqueService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const estoqueController = new EstoqueController()
