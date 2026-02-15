const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');

// Mock de autenticación
jest.mock('../src/middleware/auth', () => (req, res, next) => {
    req.user = { id: '507f1f77bcf86cd799439011' };
    next();
});

describe('Pruebas CRUD de Productos', () => {
    
    // Aumentamos el tiempo de espera global para este bloque a 20 segundos
    // porque la base de datos en memoria tarda en arrancar
    jest.setTimeout(20000);

    afterAll(async () => {
        await mongoose.connection.close();
        // Forzamos el cierre para que Jest no se quede abierto
    });

    it('Debe crear un nuevo producto', async () => {
        const res = await request(app)
            .post('/api/products')
            .send({
                name: 'Laptop Test',
                price: 1500,
                description: 'Prueba unitaria'
            });
        
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('_id');
        expect(res.body.name).toEqual('Laptop Test');
    });

    it('Debe obtener todos los productos', async () => {
        const res = await request(app).get('/api/products');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });
});