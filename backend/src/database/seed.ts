import 'dotenv/config'
import bcrypt from 'bcrypt'
import { db } from './knex.js'
async function main() {
    const email = process.env.ADMIN_EMAIL
    const senha = process.env.ADMIN_SENHA

    if (!email || !senha) {
        throw new Error('Defina ADMIN_EMAIL e ADMIN_SENHA no .env')
    }

    const salt = Number(process.env.BCRYPT_SALT) || 10

    let cargo = await db('cargo_func').where({ nome: 'Administrador' }).first()
    if (!cargo) {
        const [novo] = await db('cargo_func').insert({ nome: 'Administrador' }).returning('*')
        cargo = novo
    }

    const existe = await db('funcionarios').where({ email }).first()
    if (existe) {
        console.log('Admin já existe, nada a fazer.')
        return
    }

    await db('funcionarios').insert({
        nome: 'Admin',
        email,
        senha: await bcrypt.hash(senha, salt),
        id_cargo: cargo.id
    })

    console.log(`Admin criado: ${email}`)
}

main()
    .catch((error) => {
        console.error(error)
        process.exitCode = 1
    })
    .finally(() => db.destroy())
