import Setor from "../../model/setores/setor";

const createBylist = async (movies, mercadoId) => {
    const response = {
        sucess: [],
        error: []
        
    }
    for (const setor of setores) {
        const setorCreate = await Setor.create ({
            lote: setor,
            mercadoId
        })

        if (!setorCreate) {
            response.error.push(setor)
            continue
        }
        response.sucess.push(setor)
    }
}
export default createBylist