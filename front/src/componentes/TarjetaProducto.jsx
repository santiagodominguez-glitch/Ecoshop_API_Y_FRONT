"use client";

import { formatearPesos, nombreCategoria } from "../lib/api";

export default function TarjetaProducto({ producto, onAgregar }) {
  const {
    nombre,
    categoria,
    precio,
    wattsAntes,
    wattsDespues,
    horasDia,
    ahorroKwhMes,
    ahorroPesosMes,
  } = producto;

  return (
    <article className="tarjeta">
      <span className="categoria">{nombreCategoria(categoria)}</span>
      <h3>{nombre}</h3>
      <p>
        Reemplaza un equipo de {wattsAntes} W por uno de {wattsDespues} W, usado{" "}
        {horasDia} h al día. Ahorra{" "}
        <span className="ahorro">{ahorroKwhMes} kWh</span> al mes.
      </p>
      <p className="precio">{formatearPesos(precio)}</p>
      <p>
        Ahorro al mes:{" "}
        <span className="ahorro">{formatearPesos(ahorroPesosMes)}</span>
      </p>
      <button
        type="button"
        className="btn-ecoshop"
        onClick={() => onAgregar(producto)}
      >
        Agregar al carrito
      </button>
    </article>
  );
}
