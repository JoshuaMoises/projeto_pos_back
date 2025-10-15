import model from "../../model/index.js";

const destroy = async (id) => {
  try {
    const mercado = await model.Mercado.destroy({
      where: { id },
    });

    if (!mercado) {
      return false;
    }
    return mercado;
  } catch (error) {
    console.error(error);
    throw new Error("Erro ao deletar mercado");
  }
};

export default destroy;
