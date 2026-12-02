import bcrypt from "bcrypt"
import { funcionarioRepository } from "../repositories/funcionario.repository.js";
import type { CriarFuncionario, AtualizarFuncionario } from "../types/funcionario.js";
import { AppError } from "../utils/erros.js";
import { filtrarCampos, validarObrigatorios } from "../utils/validacao.js";

const CAMPOS = ["nome", "email", "senha", "id_cargo"]
const OBRIGATORIOS = ["nome", "email", "senha"]

// tira a senha do objeto antes de mandar pro front
const semSenha = (registro: Record<string, unknown>) => {
    const { senha: _senha, ...resto } = registro
    return resto
}

const gerarHash = async (senha: string) => {
    const BCRYPT_SALT = Number(process.env.BCRYPT_SALT)

    if (!BCRYPT_SALT) {
        throw new Error("Falta configuração de salt");
    }

    return await bcrypt.hash(senha, BCRYPT_SALT)
}

class FuncionarioService {
    async getAll() {
        const registros = await funcionarioRepository.getAll()
        return registros.map(semSenha)
    }
    async create(dados: CriarFuncionario) {
        const novo = filtrarCampos(dados, CAMPOS)
        validarObrigatorios(novo, OBRIGATORIOS)

        novo.senha = await gerarHash(String(novo.senha))

        const criado = await funcionarioRepository.create(novo as unknown as CriarFuncionario)
        return semSenha(criado)
    }
    async getById(id: string) {
        const registro = await funcionarioRepository.getById(id)

        if (!registro) {
            throw new AppError("Funcionário não encontrado(a)", 404)
        }

        return semSenha(registro)
    }
    async update(dados: AtualizarFuncionario, id: string) {
        const alterado = filtrarCampos(dados, CAMPOS)

        if (Object.keys(alterado).length === 0) {
            throw new AppError("Nenhum campo válido para atualizar", 400)
        }

        if (typeof alterado.senha === "string") {
            alterado.senha = await gerarHash(alterado.senha)
        }

        const registro = await funcionarioRepository.update(alterado as unknown as AtualizarFuncionario, id)

        if (!registro) {
            throw new AppError("Funcionário não encontrado(a)", 404)
        }

        return semSenha(registro)
    }
    async delete(id: string) {
        const registro = await funcionarioRepository.delete(id)

        if (!registro) {
            throw new AppError("Funcionário não encontrado(a)", 404)
        }
    }
}

export const funcionarioService = new FuncionarioService()
