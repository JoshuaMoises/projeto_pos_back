import model from "../../model/index.js";

const createProduto = async (produto) => {
  const novoProduto = await model.Produto.create({
    nome: produto.nome,
    preco: produto.preco,
    descricao: produto.descricao,
  });

  return novoProduto;
};

export default createProduto;
