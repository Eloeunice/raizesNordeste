import { cadastrarCliente } from "../services/cliente.service.js";

export async function criarCliente(req, res) {
    const cliente = await cadastrarCliente(req.body)
    res.status(201).json(cliente)
}
