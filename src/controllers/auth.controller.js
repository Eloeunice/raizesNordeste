import { logar } from "../services/auth.service.js";

export async function logarUsuario(req, res) {
  const login = await logar(req.body);
  res.status(200).json(login);
}
