import { funcionarioRepository } from "../repositories/funcionario.repository.js";
import type { Login } from "../types/auth.js";
import { AppError } from "../utils/erros.js";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'

class AuthService {
    async login(dados: Login) {
        if (!dados?.email || !dados?.senha) {
            throw new AppError("Informe e-mail e senha", 400);
        }

        const user = await funcionarioRepository.getByEmail(dados.email)

        if (!user) {
            throw new AppError("E-mail ou senha inválido", 401);
        }

        const senhaValida = await bcrypt.compare(dados.senha, user.senha)

        if (!senhaValida) {
            throw new AppError("E-mail ou senha inválido", 401);
        }

        const JWT_KEY = process.env.JWT_KEY

        if (!JWT_KEY) {
            throw new Error("Auth mal configurado");
        }

        const token = jwt.sign(
            {
                id_user: user.id,
                nome_user: user.nome,
                email_user: user.email
            },
            JWT_KEY,
            { expiresIn: "8h" }
        )

        return {
            nome: user.nome,
            email: user.email,
            token: token
        }

    }
}

export const authService = new AuthService()
