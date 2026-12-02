import { cargoFuncRepository } from "../repositories/cargo-func.repository.js";
import type { CriarCargoFunc, AtualizarCargoFunc } from "../types/cargo-func.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome"]
const OBRIGATORIOS = ["nome"]

class CargoFuncService {
    async getAll() {
        return await cargoFuncRepository.getAll()
    }
    async create(dados: CriarCargoFunc) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await cargoFuncRepository.create(novo as unknown as CriarCargoFunc)
    }
    async getById(id: string) {
        const registro = await cargoFuncRepository.getById(id)

        if (!registro) {
            throw new AppError("Cargo não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarCargoFunc, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await cargoFuncRepository.update(alterado as unknown as AtualizarCargoFunc, id)

        if (!registro) {
            throw new AppError("Cargo não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await cargoFuncRepository.delete(id)

        if (!registro) {
            throw new AppError("Cargo não encontrado(a)", 404)
        }
    }
}

export const cargoFuncService = new CargoFuncService()
