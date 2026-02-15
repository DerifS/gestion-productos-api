const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Leer el token del header (Authorization: Bearer <token>)
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ msg: 'No hay token, permiso denegado' });
    }

    try {
        // Limpiamos el string "Bearer " si viene incluido
        const tokenClean = token.replace('Bearer ', '');
        const decoded = jwt.verify(tokenClean, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token no es válido' });
    }
};