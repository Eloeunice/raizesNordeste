import { Router } from "express"

const clienteRoutes = Router()

// CADASTRO DE CLIENTE
clienteRoutes.post('/',(req, res) => {
 res.send("Cadastro de cliente")
})

export default clienteRoutes
