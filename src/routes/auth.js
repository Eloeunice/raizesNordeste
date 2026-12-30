import { Router } from "express"
import { validar } from "../middlewares/validar.js"
import { logarUsuarioSchema } from "../schemas/auth.schema.js"

const authRoutes = Router()

// LOGIN
authRoutes.post('/login',validar(logarUsuarioSchema),(req, res) => {
 res.send("Login")
})

export default authRoutes