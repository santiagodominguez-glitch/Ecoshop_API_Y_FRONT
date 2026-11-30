"use client";

import { useEffect, useState } from "react";
import Encabezado from "../../componentes/Encabezado";
import {
  obtenerProductos,
  crearProducto,
  eliminarProducto,
  obtenerPedidos,
  formatearPesos,
  nombreCategoria,
} from "../../lib/api";

const FORM_INICIAL = {
  nombre: "",
  categoria: "cocina",
  precio: "",
  wattsAntes: "",
  wattsDespues: "",
  horasDia: "",
};

export default function AdminPage() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [formulario, setFormulario] = useState(FORM_INICIAL);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function cargarDatos() {
    setError("");
    try {
      const [listaProductos, listaPedidos] = await Promise.all([
        obtenerProductos(),
        obtenerPedidos(),
      ]);
      setProductos(listaProductos);
      setPedidos(listaPedidos);
    } catch {
      setError(
        "No se pudo conectar con la API. Asegúrate de ejecutar 'npm run dev' en la carpeta api/."
      );
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  function manejarCambio(e) {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  }

  async function manejarCrear(e) {
    e.preventDefault();
    setError("");
    setMensaje("");
    try {
      await crearProducto({
        nombre: formulario.nombre,
        categoria: formulario.categoria,
        precio: Number(formulario.precio),
        wattsAntes: Number(formulario.wattsAntes),
        wattsDespues: Number(formulario.wattsDespues),
        horasDia: Number(formulario.horasDia),
      });
      setFormulario(FORM_INICIAL);
      setMensaje("Producto creado correctamente.");
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function manejarEliminar(id) {
    setError("");
    setMensaje("");
    try {
      await eliminarProducto(id);
      setMensaje("Producto eliminado.");
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <Encabezado
        titulo="Administración"
        subtitulo="Crea o elimina productos del catálogo y consulta los pedidos registrados."
      />
      <main>
        {error && <div className="alerta-error">{error}</div>}
        {mensaje && <div className="alerta-exito">{mensaje}</div>}

        <section className="panel-admin">
          <h2>Nuevo producto</h2>
          <form onSubmit={manejarCrear} className="grid-form">
            <input
              name="nombre"
              className="form-control"
              placeholder="Nombre del producto"
              value={formulario.nombre}
              onChange={manejarCambio}
              required
            />
            <select
              name="categoria"
              className="form-control"
              value={formulario.categoria}
              onChange={manejarCambio}
            >
              <option value="cocina">Cocina</option>
              <option value="climatizacion">Climatización</option>
              <option value="oficina">Oficina</option>
            </select>
            <input
              name="precio"
              type="number"
              className="form-control"
              placeholder="Precio (COP)"
              value={formulario.precio}
              onChange={manejarCambio}
              required
            />
            <input
              name="wattsAntes"
              type="number"
              className="form-control"
              placeholder="Watts equipo viejo"
              value={formulario.wattsAntes}
              onChange={manejarCambio}
              required
            />
            <input
              name="wattsDespues"
              type="number"
              className="form-control"
              placeholder="Watts equipo nuevo"
              value={formulario.wattsDespues}
              onChange={manejarCambio}
              required
            />
            <input
              name="horasDia"
              type="number"
              step="0.1"
              className="form-control"
              placeholder="Horas de uso al día"
              value={formulario.horasDia}
              onChange={manejarCambio}
              required
            />
            <button type="submit" className="btn-ecoshop">
              Crear producto
            </button>
          </form>
        </section>

        <section className="panel-admin">
          <h2>Productos registrados ({productos.length})</h2>
          <div className="tabla-contenedor">
            <table className="tabla-admin">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Ahorro/mes</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.nombre}</td>
                    <td>{nombreCategoria(p.categoria)}</td>
                    <td>{formatearPesos(p.precio)}</td>
                    <td>{formatearPesos(p.ahorroPesosMes)}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-peligro"
                        onClick={() => manejarEliminar(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel-admin">
          <h2>Pedidos recientes ({pedidos.length})</h2>
          {pedidos.length === 0 ? (
            <p className="detalle">Aún no hay pedidos registrados.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla-admin">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Cliente</th>
                    <th>Fecha</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map((ped) => (
                    <tr key={ped.id}>
                      <td>#{ped.id}</td>
                      <td>{ped.cliente}</td>
                      <td>{new Date(ped.fecha).toLocaleString("es-CO")}</td>
                      <td>{formatearPesos(ped.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

