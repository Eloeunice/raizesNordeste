import { Router } from "express"
import { validar } from "../middlewares/validar.js"
import { cadastrarClienteSchema } from "../schemas/cliente.schema.js"
import { criarCliente } from "../controllers/cliente.controller.js"

const clienteRoutes = Router()

// CADASTRO DE CLIENTE
clienteRoutes.post('/',validar(cadastrarClienteSchema),criarCliente)

export default clienteRoutes
