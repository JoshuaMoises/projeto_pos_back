import getCompradores from "../../service/mercado/getMercado.js"
import getPrateleira from "../../service/mercado/getProduto.js"
import mercadorController from '../../controllers/mercado/mercadorController.js'
import createProdutoService from "../../service/mercado/createProduto.js"

const getMercado = async (req,res) =>{
    res.json ({
        message: "mercado logo ali"
    })
}
const getProduto = async (req, res) => {
  const produtos = await getPrateleira()
  res.json({
    message: "Produto naquela prateleira",
    data: produtos,
  })
}
export const createComprador = async (req, res) => {
try {
    const mercadoCriado = await createMercado(req.body)

  if (!mercadoCriado) {
    return res.status(400).json({ message: "erro ao criar descrição para o mercado" })
  }

  res.status(201).json({ data: mercadoCriado })
} catch (error) {
    console.log(error)
    res.status (500)
    res.json ({
        message: "ocorreu um erro"
    })
}
}

const createProdutoController = async (req, res) => {
  try {
    const novoProduto = await createProdutoService(req.body)
  if (!novoProduto) {
    res.status(400).json({ message: "erro ao criar produto" })
    return
  }

  res.status(201).json({ data: novoProduto })
  } catch (error) {
    console.log(error)
    res.status(500)
    res.json ({
        message: "ocorreu um erro"
    })
  }
}

export default {
  createComprador,
  createProdutoController,
  getMercado,
  getProduto
};

