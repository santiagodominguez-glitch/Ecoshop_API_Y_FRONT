"use client";
 
import { useState } from "react";
import { formatearPesos } from "../lib/api";

export default function Carrito({
  items,
  onVaciar,
  onQuitar,
  onConfirmarPedido,
  enviando,
  mensajePedido,
}) {
  const [cliente, setCliente] = useState("");

  const total = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const ahorroMensual = items.reduce(
    (acc, item) => acc + (item.ahorroPesosMes || 0) * item.cantidad,
    0
  );
  const mesesRecuperacion =
    ahorroMensual > 0 ? Math.ceil(total / ahorroMensual) : 0;

  async function manejarSubmit(e) {
    e.preventDefault();
    if (!cliente.trim() || items.length === 0) return;
    const exito = await onConfirmarPedido(cliente.trim());
    if (exito) setCliente("");
  }

  return (
    <aside id="carrito">
      <h2>Carrito</h2>
      {items.length === 0 ? (
        <p className="detalle">El carrito está vacío.</p>
      ) : (
        <>
          <ul id="lista-carrito">
            {items.map(({ id, nombre, precio, cantidad }) => (
              <li key={id} className="item-carrito">
                <span>
                  {nombre} × {cantidad}: {formatearPesos(precio * cantidad)}
                </span>
                <button
                  type="button"
                  className="btn-quitar"
                  onClick={() => onQuitar(id)}
                  aria-label={`Quitar ${nombre}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <p id="total">
            <strong>Total:</strong> {formatearPesos(total)}
          </p>
          <p id="ahorro">
            Ahorra <strong>{formatearPesos(ahorroMensual)}</strong> al mes
            {mesesRecuperacion > 0
              ? `: la compra se paga sola en ${mesesRecuperacion} meses.`
              : "."}
          </p>

          <form onSubmit={manejarSubmit} className="form-pedido">
            <label htmlFor="cliente" className="form-label">
              Nombre del cliente
            </label>
            <input
              id="cliente"
              type="text"
              className="form-control"
              placeholder="Tu nombre completo"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              required
            />
            <div className="acciones-carrito">
              <button type="submit" className="btn-ecoshop" disabled={enviando}>
                {enviando ? "Enviando..." : "Confirmar pedido"}
              </button>
              <button
                type="button"
                className="btn-secundario"
                onClick={onVaciar}
              >
                Vaciar carrito
              </button>
            </div>
          </form>
        </>
      )}
      {mensajePedido && <p className="alerta-exito">{mensajePedido}</p>}
    </aside>
  );
}
