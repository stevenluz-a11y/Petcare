import { type Request, type Response } from "express"
import { consultaService } from "../services/consulta.service.js"
import type { CriarConsulta, AtualizarConsulta } from "../types/consulta.js";
import { tratarErro } from "../utils/erros.js"

class ConsultaController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await consultaService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarConsulta = req.body

        try {
            const criado = await consultaService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await consultaService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarConsulta = req.body
        const id = req.params.id
        try {
            const atualizado = await consultaService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await consultaService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const consultaController = new ConsultaController()
