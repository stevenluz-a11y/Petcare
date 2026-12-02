import { type Request, type Response } from "express"
import { registroPontoService } from "../services/registro-ponto.service.js"
import type { CriarRegistroPonto, AtualizarRegistroPonto } from "../types/registro-ponto.js";
import { tratarErro } from "../utils/erros.js"

class RegistroPontoController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await registroPontoService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarRegistroPonto = req.body

        try {
            const criado = await registroPontoService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await registroPontoService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarRegistroPonto = req.body
        const id = req.params.id
        try {
            const atualizado = await registroPontoService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await registroPontoService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const registroPontoController = new RegistroPontoController()
