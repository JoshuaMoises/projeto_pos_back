import express from 'express'
import mercadorController from '../../controllers/mercado/mercadorController.js'
import auth from '../../middleware/auth.js'

const routerMercado = express.Router()

routerMercado.post("/produto", auth, mercadorController.createProdutoController)
routerMercado.post("/mercado", auth, mercadorController.createCompradorController)
routerMercado.get("/mercado", auth, mercadorController.getMercado)
routerMercado.get("/produto", auth, mercadorController.getProduto)
routerMercado.delete("/mercado/:id", auth, mercadorController.destroyMercado)
routerMercado.patch("/mercado/:id", auth, mercadorController.mercadoUpdate )
export default routerMercado