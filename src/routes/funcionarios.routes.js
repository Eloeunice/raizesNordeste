import { Router } from "express"
import { validar } from "../middlewares/validar.js"
import { cadastrarFuncionarioSchema } from "../schemas/funcionario.schema.js"

const funcionarioRoutes = Router()

// CADASTRO DE FUNCIONÁRIOS
funcionarioRoutes.post('/',validar(cadastrarFuncionarioSchema),(req, res) => {
 res.send("Cadastro de funcionario")
})

export default funcionarioRoutes