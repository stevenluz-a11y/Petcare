import express from 'express'
import { clienteRouter } from './routes/cliente.route.js'
import { animalRouter } from './routes/animal.route.js'
import { petDonoRouter } from './routes/pet-dono.route.js'
import { cargoFuncRouter } from './routes/cargo-func.route.js'
import { funcionarioRouter } from './routes/funcionario.route.js'
import { estoqueRouter } from './routes/estoque.route.js'
import { frotaRouter } from './routes/frota.route.js'
import { parceiroRouter } from './routes/parceiro.route.js'
import { aumigoRouter } from './routes/aumigo.route.js'
import { servicoRouter } from './routes/servico.route.js'
import { coletaRouter } from './routes/coleta.route.js'
import { consultaRouter } from './routes/consulta.route.js'
import { vendaRouter } from './routes/venda.route.js'
import { registroPontoRouter } from './routes/registro-ponto.route.js'
import { logSistemaRouter } from './routes/log-sistema.route.js'
import { authRouter } from './routes/auth.route.js'

const app = express()
const port = 2006

app.use(express.json())

app.get('/', (_req, res) => {
    res.json("API Funcionando!!")
})

app.use("/auth", authRouter)
app.use("/cliente", clienteRouter)
app.use("/animal", animalRouter)
app.use("/pet-dono", petDonoRouter)
app.use("/cargo-func", cargoFuncRouter)
app.use("/funcionario", funcionarioRouter)
app.use("/estoque", estoqueRouter)
app.use("/frota", frotaRouter)
app.use("/parceiro", parceiroRouter)
app.use("/aumigo", aumigoRouter)
app.use("/servico", servicoRouter)
app.use("/coleta", coletaRouter)
app.use("/consulta", consultaRouter)
app.use("/venda", vendaRouter)
app.use("/registro-ponto", registroPontoRouter)
app.use("/log-sistema", logSistemaRouter)

app.listen(port, () => {
    console.log(`API RODANDO EM http://localhost:${port}`);
})
