import { Router } from "express"
import { validar } from "../middlewares/validar.js"
import { cadastrarClienteSchema } from "../schemas/cliente.schema.js"

const clienteRoutes = Router()

// CADASTRO DE CLIENTE
clienteRoutes.post('/',validar(cadastrarClienteSchema),(req, res) => {
 res.send("Cadastro de cliente")
})

export default clienteRoutes
