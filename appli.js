const express = require('express');
const app = express();
const port = 5000;
const os = require('os');

app.get('/', (req, res) => {
    res.send('Coucou');
});

app.listen(port, () => {
  console.log(`Serveur port ${port} - Adresse IP: ${os.networkInterfaces()['ens18'][0].address}`);
});
