import { type Request, type Response } from "express"
import { logSistemaService } from "../services/log-sistema.service.js"
import type { CriarLogSistema, AtualizarLogSistema } from "../types/log-sistema.js";
import { tratarErro } from "../utils/erros.js"

class LogSistemaController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await logSistemaService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarLogSistema = req.body

        try {
            const criado = await logSistemaService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await logSistemaService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarLogSistema = req.body
        const id = req.params.id
        try {
            const atualizado = await logSistemaService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await logSistemaService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const logSistemaController = new LogSistemaController()
