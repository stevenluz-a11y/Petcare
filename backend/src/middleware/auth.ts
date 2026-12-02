import { type Request, type Response, type NextFunction } from 'express'
import jwt from 'jsonwebtoken'

interface JwtPayloadRq {
    id_user: string
    nome_user: string
    email_user: string
}

interface ReqInterna extends Request {
    user?: JwtPayloadRq
}

export const alfandegaAPI = (req: ReqInterna, res: Response, next: NextFunction) => {

    const reqVisto = req.headers.authorization

    if (!reqVisto) {
        return res.status(401).json({ message: "Token não encontrado" })
    }

    const [tipo, token] = reqVisto.split(" ")

    if (tipo !== "Bearer" || !token) {
        return res.status(401).json({ message: "Formato de token invalido" })
    }

    const JWT_KEY = process.env.JWT_KEY

    if (!JWT_KEY) {
        return res.status(500).json({ message: "Chave não provisionada" })
    }

    try {
        const decodificado = jwt.verify(token, JWT_KEY) as JwtPayloadRq
        req.user = decodificado

        return next()
    } catch (error) {
        return res.status(401).json({ message: "Token invalido" })
    }

}
