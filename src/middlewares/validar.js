export function validar(schema) {
    return (req, res, next) => {
       req.body =  schema.parse(req.body)
        next()
    }
}