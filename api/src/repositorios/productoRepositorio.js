// =============================================================
// CAPA 3 · REPOSITORIO: productoRepositorio.js
// Unica capa que escribe SQL para la tabla productos.
// =============================================================

import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));

export function listar(categoria) {
    if (categoria) {
        return bd
            .prepare("SELECT id, nombre, categoria, precio, wattsAntes, wattsDespues, horasDia FROM productos WHERE categoria = ? ORDER BY id")
            .all(categoria);
    }
    return bd
        .prepare("SELECT id, nombre, categoria, precio, wattsAntes, wattsDespues, horasDia FROM productos ORDER BY id")
        .all();
}

export function buscarPorId(id) {
    return bd
        .prepare("SELECT id, nombre, categoria, precio, wattsAntes, wattsDespues, horasDia FROM productos WHERE id = ?")
        .get(id);
}

export function crear(producto) {
    const resultado = bd
        .prepare("INSERT INTO productos (nombre, categoria, precio, wattsAntes, wattsDespues, horasDia) VALUES (?, ?, ?, ?, ?, ?)")
        .run(
            producto.nombre,
            producto.categoria,
            producto.precio,
            producto.wattsAntes,
            producto.wattsDespues,
            producto.horasDia
        );
    return buscarPorId(Number(resultado.lastInsertRowid));
}

export function actualizar(id, producto) {
    const resultado = bd
        .prepare("UPDATE productos SET nombre = ?, categoria = ?, precio = ?, wattsAntes = ?, wattsDespues = ?, horasDia = ? WHERE id = ?")
        .run(
            producto.nombre,
            producto.categoria,
            producto.precio,
            producto.wattsAntes,
            producto.wattsDespues,
            producto.horasDia,
            id
        );
    return resultado.changes > 0 ? buscarPorId(id) : null;
}

export function eliminar(id) {
    const resultado = bd.prepare("DELETE FROM productos WHERE id = ?").run(id);
    return resultado.changes > 0; 
}
