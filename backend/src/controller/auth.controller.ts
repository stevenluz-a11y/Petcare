import { type Request, type Response } from "express"
import type { Login } from "../types/auth.js"
import { authService } from "../services/auth.service.js"
import { tratarErro } from "../utils/erros.js"

class AuthController {
    async login(req: Request, res: Response) {
        const dados: Login = req.body;
        try {
            const userAutorizado = await authService.login(dados);
            return res.status(200).json(userAutorizado);
        } catch (error) {
            return tratarErro(res, error)
        }
    }
}

export const authController = new AuthController()
