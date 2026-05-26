const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

// Inicializar Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de Seguridad y Parseo de datos
app.use(helmet()); // Protege las cabeceras HTTP (Evita vulnerabilidades comunes)
app.use(cors());   // Permite que tu Frontend de React se comunique con este Backend
app.use(express.json()); // Permite recibir datos en formato JSON desde los formularios

// Importar rutas
const paymentRoutes = require('./src/routes/paymentRoutes');
app.use('/api/payments', paymentRoutes);

// Conexión a Base de Datos (MongoDB)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Conectado a MongoDB de forma segura'))
    .catch((error) => console.error('❌ Error crítico conectando a MongoDB:', error));

// Ruta de prueba inicial
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        mensaje: 'API de DJ Gustavo Delgadillo funcionando al 100%',
        estado: 'Seguro'
    });
});

// Arrancar el Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor Backend corriendo en el puerto ${PORT}`);
});
