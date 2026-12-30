import express from 'express'
import authRoutes from './routes/auth.js';
import clienteRoutes from './routes/clientes.routes.js';
import funcionarioRoutes from './routes/funcionarios.routes.js';

const app = express()

app.use(express.json());
app.get('/',(req,res) => {
    res.send('API ON!')
})

app.use("/auth",authRoutes)
app.use("/clientes", clienteRoutes)
app.use("/funcionarios", funcionarioRoutes)

export default app