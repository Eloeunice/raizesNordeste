import { Router } from "express"

const funcionarioRoutes = Router()

// CADASTRO DE FUNCIONÁRIOS
funcionarioRoutes.post('/',(req, res) => {
 res.send("Cadastro de funcionario")
})

export default funcionarioRoutes