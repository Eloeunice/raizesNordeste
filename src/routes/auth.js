import { Router } from "express"

const authRoutes = Router()

// CADASTRO DE CLIENTE
authRoutes.post('/cadastro',(req, res) => {
 res.send("Cadastro de cliente")
})


// CADASTRO DE FUNCIONÁRIOS
authRoutes.post('/cadastro/funcionario',(req, res) => {
 res.send("Cadastro de funcionario")
})


// LOGIN
authRoutes.post('/login',(req, res) => {
 res.send("Login")
})

export default authRoutes