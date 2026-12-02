import { type Request, type Response } from "express"
import { funcionarioService } from "../services/funcionario.service.js"
import type { CriarFuncionario, AtualizarFuncionario } from "../types/funcionario.js";
import { tratarErro } from "../utils/erros.js"

class FuncionarioController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await funcionarioService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarFuncionario = req.body

        try {
            const criado = await funcionarioService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await funcionarioService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarFuncionario = req.body
        const id = req.params.id
        try {
            const atualizado = await funcionarioService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await funcionarioService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const funcionarioController = new FuncionarioController()
