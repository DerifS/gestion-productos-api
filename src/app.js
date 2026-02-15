const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const path = require('path');

const app = express();

// Conectar a DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir archivos estáticos (el Login HTML)
app.use(express.static(path.join(__dirname, 'public')));

// Rutas API
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

// Ruta base para servir el index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Exportar app para Vercel y para Pruebas, escuchar si no es test
if (process.env.NODE_ENV !== 'test') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
}

module.exports = app;