import express from 'express'
import mercadorController from '../../controllers/mercado/mercadorController.js'

const routerMercado = express.Router()

routerMercado.post("/produto", mercadorController.createProdutoController)
routerMercado.post("/mercado", mercadorController.createComprador)
routerMercado.get("/mercado", mercadorController.getMercado)
routerMercado.get("/produto", mercadorController.getProduto)
export default routerMercado