import { clienteRepository } from "../repositories/cliente.repository.js";
import type { CriarCliente, AtualizarCliente } from "../types/cliente.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome", "telefone", "idade", "email"]
const OBRIGATORIOS = ["nome", "telefone", "idade", "email"]

class ClienteService {
    async getAll() {
        return await clienteRepository.getAll()
    }
    async create(dados: CriarCliente) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        return await clienteRepository.create(novo as unknown as CriarCliente)
    }
    async getById(id: string) {
        const registro = await clienteRepository.getById(id)

        if (!registro) {
            throw new AppError("Cliente não encontrado(a)", 404)
        }

        return registro
    }
    async update(dados: AtualizarCliente, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        const registro = await clienteRepository.update(alterado as unknown as AtualizarCliente, id)

        if (!registro) {
            throw new AppError("Cliente não encontrado(a)", 404)
        }

        return registro
    }
    async delete(id: string) {
        const registro = await clienteRepository.delete(id)

        if (!registro) {
            throw new AppError("Cliente não encontrado(a)", 404)
        }
    }
}

export const clienteService = new ClienteService()
