const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config();

const connectDB = async () => {
    try {
        // Intentamos conectar a la nube (para cuando estés en Vercel)
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000 // Si en 5 seg no conecta, salta al plan B
        });
        console.log('MongoDB Atlas Conectado (Nube)');
    } catch (error) {
        console.log('Internet bloqueado. Iniciando Base de Datos Local (Memoria)...');
        // PLAN B: Base de datos local para que tu tarea funcione
        const mongoServer = await MongoMemoryServer.create();
        await mongoose.connect(mongoServer.getUri());
        console.log('MongoDB Local Conectado. ¡Ya puedes trabajar!');
    }
};

module.exports = connectDB;