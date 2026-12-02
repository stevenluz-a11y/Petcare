import { frotaRepository } from "../repositories/frota.repository.js";
import type { CriarFrota, AtualizarFrota } from "../types/frota.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["marca", "modelo"]
const OBRIGATORIOS = ["marca", "modelo"]

class FrotaService {
    async getAll() {
        return await frotaRepository.getAll()
    }
    async create(dados: CriarFrota) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await frotaRepository.create(novo as unknown as CriarFrota)
    }
    async getById(id: string) {
        const registro = await frotaRepository.getById(id)

        if (!registro) {
            throw new AppError("Veículo não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarFrota, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await frotaRepository.update(alterado as unknown as AtualizarFrota, id)

        if (!registro) {
            throw new AppError("Veículo não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await frotaRepository.delete(id)

        if (!registro) {
            throw new AppError("Veículo não encontrado(a)", 404)
        }
    }
}

export const frotaService = new FrotaService()
