import model from '../../model/index.js'

const update = async (Date,id) => {
    const mercado = await model.Mercado.update (Date,{
        where: {
            id
        }
    })
    if (!mercado) {
        return false
    }
    return mercado
}

export default update