const express = require('express');
const router = express.Router();
const { MercadoPagoConfig, Preference } = require('mercadopago');

// Inicializar Mercado Pago con el token de tu archivo .env
const client = new MercadoPagoConfig({ 
    accessToken: process.env.MP_ACCESS_TOKEN 
});

// Endpoint para crear la preferencia de pago
router.post('/create-preference', async (req, res) => {
    try {
        const { titulo, precio, cantidad } = req.body;

        const body = {
            items: [
                {
                    title: titulo || 'Anticipo Servicio DJ Gustavo',
                    quantity: cantidad || 1,
                    unit_price: Number(precio) || 1500,
                    currency_id: 'MXN',
                }
            ],
            // Mercado Pago exige que estas rutas sean HTTPS. NO acepta localhost.
            back_urls: {
                success: 'https://misitio.com/pago-exitoso',
                failure: 'https://misitio.com/pago-fallido',
                pending: 'https://misitio.com/pago-pendiente'
            },
            auto_return: 'approved',
        };

        const preference = new Preference(client);
        const result = await preference.create({ body });

        // Devolvemos el ID al frontend
        res.json({ id: result.id });

    } catch (error) {
        console.error('Error al crear preferencia en Mercado Pago:', error);
        res.status(500).json({ error: 'Error al generar el cobro' });
    }
});

module.exports = router;
