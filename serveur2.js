const express = require('express');
const app = express();
app.use(express.json());

app.post('/paiement', function(req, res) {
    res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, function() {
    console.log('Serveur Fotiepay lance!');
});