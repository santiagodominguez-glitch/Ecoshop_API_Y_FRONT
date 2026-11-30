"use client";
 
import { useEffect, useState } from "react";
import Encabezado from "../../componentes/Encabezado";
import Filtros from "../../componentes/Filtros";
import TarjetaProducto from "../../componentes/TarjetaProducto";
import Carrito from "../../componentes/Carrito";
import { obtenerProductos, crearPedido } from "../../lib/api";

export default function CatalogoPage() {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [enviandoPedido, setEnviandoPedido] = useState(false);
  const [mensajePedido, setMensajePedido] = useState("");

  useEffect(() => {
    let activo = true;
    async function cargar() {
      setCargando(true);
      setError("");
      try {
        const datos = await obtenerProductos(categoria);
        if (activo) setProductos(datos);
      } catch {
        if (activo) {
          setError(
            "No se pudo conectar con la API de Ecoshop. Verifica que el servidor esté prendido (npm run dev en la carpeta api)."
          );
        }
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => {
      activo = false;
    };
  }, [categoria]);

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  function agregarAlCarrito(producto) {
    setMensajePedido("");
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  }

  function quitarDelCarrito(id) {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  }

  async function confirmarPedido(cliente) {
    setEnviandoPedido(true);
    setError("");
    setMensajePedido("");
    try {
      const pedido = await crearPedido({
        cliente,
        productos: carrito.map(({ id, nombre, precio, cantidad }) => ({
          id,
          nombre,
          precio,
          cantidad,
        })),
      });
      setCarrito([]);
      setMensajePedido(
        `Pedido #${pedido.id} confirmado para ${pedido.cliente}.`
      );
      return true;
    } catch (err) {
      setError(err.message || "No se pudo guardar el pedido.");
      return false;
    } finally {
      setEnviandoPedido(false);
    }
  }

  return (
    <>
      <Encabezado
        titulo="Catálogo"
        subtitulo="Cada producto dice cuánto ahorra al mes, con una tarifa de 950 COP/kWh."
      />
      <main>
        <Filtros
          categoriaActual={categoria}
          onCambiarCategoria={setCategoria}
          busqueda={busqueda}
          onCambiarBusqueda={setBusqueda}
        />

        {error && <div className="alerta-error">{error}</div>}

        <div className="catalogo">
          <div>
            {cargando ? (
              <p>Cargando productos desde la API...</p>
            ) : productosFiltrados.length === 0 ? (
              <p>No hay productos que coincidan.</p>
            ) : (
              <div className="tarjetas">
                {productosFiltrados.map((producto) => (
                  <TarjetaProducto
                    key={producto.id}
                    producto={producto}
                    onAgregar={agregarAlCarrito}
                  />
                ))}
              </div>
            )}
          </div>

          <Carrito
            items={carrito}
            onVaciar={() => setCarrito([])}
            onQuitar={quitarDelCarrito}
            onConfirmarPedido={confirmarPedido}
            enviando={enviandoPedido}
            mensajePedido={mensajePedido}
          />
        </div>
      </main>
    </>
  );
}
