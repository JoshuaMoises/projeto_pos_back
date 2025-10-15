import models from "../../model/index.js"; // importa o objeto
const { Mercado } = models; // desestrutura o model Mercado

const createMercado = async (mercado) => {
  try {
    const mercadoCriado = await Mercado.create({
      lote: mercado.lote,
      localizacao: mercado.localizacao,
      caixa: mercado.caixa,
    });

    if (!mercadoCriado) {
      return false;
    }
    return mercadoCriado;
  } catch (error) {
    console.error("Erro ao criar mercado:", error);
    return false;
  }
};

export default createMercado;
