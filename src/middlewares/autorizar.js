import { AppError } from "../errors/AppError.js";

export function autorizar(...perfis) {
  return (req, res, next) => {
    if (!perfis.includes(req.usuario.perfil)) {
      throw new AppError(
        403,
        "NAO_AUTORIZADO",
        "Acesso não autorizado para o perfil",
      );
    }
    next();
  };
}
