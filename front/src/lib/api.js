const URL_BASE = "http://localhost:3001/api";

async function manejarRespuesta(respuesta) {
  if (respuesta.status === 204) {
    return null;
  }
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    const mensaje =
      datos.error ||
      (Array.isArray(datos.errores)
        ? datos.errores.join(" ")
        : "Error al comunicarse con la API.");
    throw new Error(mensaje);
  }
  return datos;
}

export async function obtenerProductos(categoria = "todas") {
  const consulta =
    categoria && categoria !== "todas"
      ? `?categoria=${encodeURIComponent(categoria)}`
      : "";
  const respuesta = await fetch(`${URL_BASE}/productos${consulta}`);
  return manejarRespuesta(respuesta);
}

export async function crearProducto(producto) {
  const respuesta = await fetch(`${URL_BASE}/productos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  return manejarRespuesta(respuesta);
}

export async function eliminarProducto(id) {
  const respuesta = await fetch(`${URL_BASE}/productos/${id}`, {
    method: "DELETE",
  });
  return manejarRespuesta(respuesta);
}

export async function crearPedido(pedido) {
  const respuesta = await fetch(`${URL_BASE}/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido),
  });
  return manejarRespuesta(respuesta);
}

export async function obtenerPedidos() {
  const respuesta = await fetch(`${URL_BASE}/pedidos`);
  return manejarRespuesta(respuesta);
}

export function formatearPesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

export function nombreCategoria(categoria) {
  if (categoria === "cocina") return "Cocina";
  if (categoria === "climatizacion") return "Climatización";
  return "Oficina";
}
