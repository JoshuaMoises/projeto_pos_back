import getCompradores from "../../service/mercado/getMercado.js"
import getPrateleira from "../../service/mercado/getProduto.js"
import mercadorController from '../../controllers/mercado/mercadorController.js'
import createProdutoService from "../../service/mercado/createProduto.js"
import createMercado from '../../service/mercado/createMercado.js'
import destroy from '../../service/mercado/detroyMercado.js'
import update from "../../service/mercado/mercadoUpdate.js"
import createBylist from "../../service/setor/createSetor.js"

const getMercado = async (req,res) =>{
    res.json ({
        message: "mercado logo ali"
    })
}
const getProduto = async (req, res) => {
  const produtos = await getPrateleira()
  res.status(200)
  res.json({
    data: produtos,
  })
}
export const createCompradorController = async (req, res) => {
try {
    const mercadoCriado = await createMercado(req.body)
  if (!mercadoCriado) {
    return res.status(400).json({ message: "erro ao criar descrição para o mercado" })
  }

  res.status(201).json({ data: mercadoCriado })

  let setorCreate
  if (req.body.setor) {
    setorCreate = await createBylist (req.body.setor, createCompradorController.id)
  }
  await createBylist (req.body.setor, createCompradorController.id)
  res.status(201);
  res.json ({
    data:createCompradorController,
    setorCreate
  })
} catch (error) {
    console.log(error)
    res.status (500)
    res.json ({
        message: `ocorreu um erro ${error.message}`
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

const destroyMercado = async (req, res) => {
  const { id } = req.params

  const mercado = await destroy(id)
  if (!mercado) {
    res.status(400)
    res.json({
      message: "erro na operação"
    })
    return
  }

  res.status(200)
  res.json({
    message: "mercado deletado com sucesso"
  })
}
const mercadoUpdate = async (req, res) => {
  const data = req.body

  const id = req.params.id
  const mercado = await update (data,id)

  if (!mercado) {
    res.status(400)
    res.json ({
      message: "não foi possivel ataualizar"
    })
  }
  res.status(200)
  res.json({
    message: "descrição do mercado atualizada com sucesso"
  })
}


export default {
  mercadoUpdate,
  destroyMercado,
  createCompradorController,
  createProdutoController,
  getMercado,
  getProduto
};

