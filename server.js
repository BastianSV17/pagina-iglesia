const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Define la ruta al directorio que contiene tus archivos estáticos (HTML, CSS, JS, imágenes)
const staticFilesPath = path.join(__dirname, 'src');

// Sirve los archivos estáticos desde la carpeta 'src'
app.use(express.static(staticFilesPath));

// Una ruta "catch-all" que envía el index.html para cualquier solicitud
// que no coincida con un archivo estático. Esto es útil si planeas
// añadir rutas del lado del cliente en el futuro.
app.get('*', (req, res) => {
    res.sendFile(path.join(staticFilesPath, 'index.html'));
});

// Inicia el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo exitosamente en http://localhost:${port}`);
});