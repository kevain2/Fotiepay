require('dotenv').config();
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(express.json());

// Créer un paiement
app.post('/paiement', async (req, res) => {
    try {
        const { montant, vendeurId } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: montant * 100, // en centimes
            currency: 'eur',
            // Argent bloqué chez Fotiepay
            capture_method: 'manual',
        });

        res.json({
            clientSecret: paymentIntent.client_secret
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Libérer l'argent au vendeur
app.post('/liberer', async (req, res) => {
    try {
        const { paymentIntentId } = req.body;

        await stripe.paymentIntents.capture(paymentIntentId);

        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log('Serveur Fotiepay démarré !');
});