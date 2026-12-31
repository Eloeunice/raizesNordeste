import { AppError } from "../errors/AppError.js";
import { verificarToken } from "../utils/jwt.js";

export function autenticar(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new AppError(401, "NAO_AUTENTICADO", "Informe o token de acesso.");
  }
  const token = header.split("Bearer ");

  try {
    req.usario = verificarToken(token);
  } catch {
    throw new AppError(401, "NAO_AUTENTICADO", "Token inválido");
  }

  next();
}
