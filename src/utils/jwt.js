import { configDotenv } from "dotenv";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN;

export function gerarToken(dados) {
  return jwt.sign(dados, JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: Number(JWT_EXPIRES_IN),
  });
}

export function verificarToken(token) {
  return jwt.verify(token, JWT_SECRET, {
    algorithms: ["HS256"],
  });
}
