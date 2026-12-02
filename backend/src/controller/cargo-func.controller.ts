import { type Request, type Response } from "express"
import { cargoFuncService } from "../services/cargo-func.service.js"
import type { CriarCargoFunc, AtualizarCargoFunc } from "../types/cargo-func.js";
import { tratarErro } from "../utils/erros.js"

class CargoFuncController {
    async getAll(_req: Request, res: Response) {
        try {
            const registros = await cargoFuncService.getAll()
            return res.status(200).json(registros)
        } catch (error) {
            return tratarErro(res, error)
        }
    }
    async create(req: Request, res: Response) {

        const dados: CriarCargoFunc = req.body

        try {
            const criado = await cargoFuncService.create(dados)

            return res.status(201).json(criado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async getById(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            const registro = await cargoFuncService.getById(id)
            return res.status(200).json(registro)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async update(req: Request<{ id: string }>, res: Response) {
        const dados: AtualizarCargoFunc = req.body
        const id = req.params.id
        try {
            const atualizado = await cargoFuncService.update(dados, id)

            return res.status(200).json(atualizado)
        } catch (error) {
            return tratarErro(res, error)
        }

    }
    async delete(req: Request<{ id: string }>, res: Response) {
        const id = req.params.id
        try {
            await cargoFuncService.delete(id)

            return res.status(204).send()
        } catch (error) {
            return tratarErro(res, error)
        }

    }
}

export const cargoFuncController = new CargoFuncController()
