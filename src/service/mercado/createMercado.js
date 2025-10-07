const createMercado = async (mercado) => {
    try {
        const mercadoCriado = await model.Mercado.create ({
        lote: mercado.lote,
        localizacao: mercado.localizacao,
        caixa: mercado.caixa
    })
    if (!mercadoCriado) {
        return false;
    }
    return mercadoCriado
    } catch (error) {
        return false
    }
}
export default createMercado