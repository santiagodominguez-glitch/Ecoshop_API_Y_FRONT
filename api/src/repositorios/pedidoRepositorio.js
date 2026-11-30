// =============================================================
// CAPA 3 · REPOSITORIO: pedidoRepositorio.js
// Unica capa que escribe SQL para la tabla pedidos.
// =============================================================

import { DatabaseSync } from "node:sqlite";

const bd = new DatabaseSync(new URL("../../datos/tienda.db", import.meta.url));

export function listar() {
    return bd
        .prepare("SELECT id, cliente, fecha, total, detalle FROM pedidos ORDER BY id DESC")
        .all();
}

export function crear(pedido) {
    const resultado = bd
        .prepare("INSERT INTO pedidos (cliente, fecha, total, detalle) VALUES (?, ?, ?, ?)")
        .run(pedido.cliente, pedido.fecha, pedido.total, pedido.detalle);
    return bd
        .prepare("SELECT id, cliente, fecha, total, detalle FROM pedidos WHERE id = ?")
        .get(Number(resultado.lastInsertRowid));
}
