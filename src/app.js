import express from 'express'
import routerMercado from "./routers/mercado/mercado.js"

const app = express()

app.use(express.json())
app.use("/", routerMercado)

export default app