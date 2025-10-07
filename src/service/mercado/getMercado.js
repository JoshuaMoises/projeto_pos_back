import model from "../../model/index.js"

const getCompradores = async (id) => {
    try {
        const mercado = await model.Mercado.findOne ({
        where: {
            id: id
        }
    })
    if (!mercado) {
        return false
    }
    return mercado
    } catch (error) {
        throw new Error(error.message);
        
    }
}
export default getCompradores