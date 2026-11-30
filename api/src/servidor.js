// =============================================================
// servidor.js: punto de entrada de la API de Ecoshop
// Se ejecuta con: npm run dev (puerto 3001)
// =============================================================

import express from "express";
import cors from "cors";
import productoRutas from "./rutas/productoRutas.js";
import pedidoRutas from "./rutas/pedidoRutas.js";

const PUERTO = 3001;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensaje: "API de Ecoshop funcionando",
        endpoints: {
            productos: "/api/productos",
            pedidos: "/api/pedidos"
        }
    });
});

app.use("/api/productos", productoRutas);
app.use("/api/pedidos", pedidoRutas);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    const codigo = err.status || 500;
    res.status(codigo).json({
        error: codigo === 400 ? "El JSON enviado no es valido" : "Error interno del servidor"
    });
});

app.listen(PUERTO, (error) => {
    if (error) {
        console.error(`No se pudo iniciar la API en el puerto ${PUERTO} (${error.code}).`);
        return;
    }
    console.log(`API de Ecoshop escuchando en http://localhost:${PUERTO}`);
});
