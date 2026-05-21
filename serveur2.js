const express = require('express');
const app = express();
app.use(express.json());

app.post('/paiement', function(req, res) {
    res.json({ success: true });
});

app.listen(3000, function() {
    console.log('Serveur Fotiepay lance!');
});