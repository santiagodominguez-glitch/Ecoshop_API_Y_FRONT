// =============================================================
// CAPA 2 · SERVICIOS: pedidoServicio.js
// Reglas del negocio para registrar y listar pedidos.
// =============================================================

import * as pedidoRepositorio from "../repositorios/pedidoRepositorio.js";

function formatearPedido(fila) {
    let productos = [];
    try {
        productos = JSON.parse(fila.detalle);
    } catch {
        productos = [];
    }
    return {
        id: fila.id,
        cliente: fila.cliente,
        fecha: fila.fecha,
        total: fila.total,
        productos
    };
}

export function listarPedidos() {
    return pedidoRepositorio.listar().map(formatearPedido);
}

export function crearPedido(datos) {
    const errores = [];

    if (typeof datos.cliente !== "string" || datos.cliente.trim() === "") {
        errores.push("El nombre del cliente es obligatorio.");
    }
    if (!Array.isArray(datos.productos) || datos.productos.length === 0) {
        errores.push("El pedido debe incluir al menos un producto del carrito.");
    }

    if (errores.length > 0) {
        return { errores };
    }

    let total = 0;
    const productosLimpios = [];

    for (const item of datos.productos) {
        const cantidad = Number(item.cantidad ?? 1);
        const precio = Number(item.precio);
        if (!item.nombre || Number.isNaN(precio) || precio <= 0 || !Number.isInteger(cantidad) || cantidad <= 0) {
            return { errores: ["Cada producto del pedido debe tener nombre, precio valido y cantidad entera mayor que 0."] };
        }
        total += precio * cantidad;
        productosLimpios.push({
            id: item.id ?? null,
            nombre: String(item.nombre).trim(),
            precio,
            cantidad
        });
    }

    const nuevoPedido = {
        cliente: datos.cliente.trim(),
        fecha: new Date().toISOString(),
        total,
        detalle: JSON.stringify(productosLimpios)
    };

    const creado = pedidoRepositorio.crear(nuevoPedido);
    return { pedido: formatearPedido(creado) };
}
