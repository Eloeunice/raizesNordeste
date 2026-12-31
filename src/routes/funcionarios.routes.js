import { Router } from "express";
import { validar } from "../middlewares/validar.js";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";
import { cadastrarFuncionarioSchema } from "../schemas/funcionario.schema.js";

const funcionarioRoutes = Router();

// CADASTRO DE FUNCIONÁRIOS
funcionarioRoutes.post(
  "/",
  autenticar,
  autorizar("ADMIN"),
  validar(cadastrarFuncionarioSchema),
);

export default funcionarioRoutes;
