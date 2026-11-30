// =============================================================
// CAPA 1 · RUTAS: productoRutas.js
// Endpoints de /api/productos
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/productoServicio.js";

const rutas = Router();

// GET /api/productos (con filtro ?categoria= opcional)
rutas.get("/", (req, res) => {
    const { categoria } = req.query;
    res.json(servicio.listarProductos(categoria));
});

// GET /api/productos/:id
rutas.get("/:id", (req, res) => {
    const producto = servicio.obtenerProducto(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(producto);
});

// POST /api/productos
rutas.post("/", (req, res) => {
    const resultado = servicio.crearProducto(req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(201).json(resultado.producto);
});

// PUT /api/productos/:id
rutas.put("/:id", (req, res) => {
    const resultado = servicio.actualizarProducto(req.params.id, req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    if (!resultado.producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(resultado.producto);
});

// DELETE /api/productos/:id
rutas.delete("/:id", (req, res) => {
    if (!servicio.eliminarProducto(req.params.id)) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(204).end();
});

export default rutas;
