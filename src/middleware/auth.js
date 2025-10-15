const auth = (req, res, next) => {
    const headers = req.headers
    const xApikey = headers ['x-api-key']

    if (xApikey != "1234") {
        res.status(401)
        res.json ({
            message: "você não tem permissão"
        })
        return
    }
    next()
}
export default auth