import express from "express";

const app = express();
const PORT = 3000;

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        nombre: "Katheryn Paz",
        cancion_favorita: "Maggots for brains"
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});