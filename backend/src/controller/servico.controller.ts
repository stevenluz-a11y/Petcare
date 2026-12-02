import { type Request, type Response } from "express"
import { servicoService } from "../services/servico.service.js"
import type { CriarServico, AtualizarServico } from "../types/servico.js";
import { tratarErro } from "../utils/erros.js"

class ServicoController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await servicoService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarServico = req.body

        try {
            const criado = await servicoService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await servicoService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarServico = req.body
        const id = req.params.id
        try {
            const atualizado = await servicoService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await servicoService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const servicoController = new ServicoController()
