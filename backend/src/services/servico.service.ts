import { servicoRepository } from "../repositories/servico.repository.js";
import type { CriarServico, AtualizarServico } from "../types/servico.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome"]
const OBRIGATORIOS = ["nome"]

class ServicoService {
    async getAll() {
        return await servicoRepository.getAll()
    }
    async create(dados: CriarServico) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await servicoRepository.create(novo as unknown as CriarServico)
    }
    async getById(id: string) {
        const registro = await servicoRepository.getById(id)

        if (!registro) {
            throw new AppError("Serviço não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarServico, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await servicoRepository.update(alterado as unknown as AtualizarServico, id)

        if (!registro) {
            throw new AppError("Serviço não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await servicoRepository.delete(id)

        if (!registro) {
            throw new AppError("Serviço não encontrado(a)", 404)
        }
    }
}

export const servicoService = new ServicoService()
