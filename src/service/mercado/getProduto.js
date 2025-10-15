import model from "../../model/index.js"

const getPrateleira = async (id) => {
    try {
        const produto = await model.Produto.findAll ({
        where: {
            id: id
        }
    })
    if (!produto) {
        return false
    }
    return produto
    } catch (error) {
        throw new Error(error.message);
        
    }
}
export default getPrateleira