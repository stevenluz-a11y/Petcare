import { type Request, type Response } from "express"
import { clienteService } from "../services/cliente.service.js"
import type { CriarCliente, AtualizarCliente } from "../types/cliente.js";
import { tratarErro } from "../utils/erros.js"

class ClienteController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await clienteService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarCliente = req.body

        try {
            const criado = await clienteService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await clienteService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarCliente = req.body
        const id = req.params.id
        try {
            const atualizado = await clienteService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await clienteService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const clienteController = new ClienteController()
