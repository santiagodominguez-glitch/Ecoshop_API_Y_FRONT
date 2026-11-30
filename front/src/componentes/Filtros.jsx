"use client";

export default function Filtros({
  categoriaActual,
  onCambiarCategoria,
  busqueda,
  onCambiarBusqueda,
}) {
  const categorias = [
    { valor: "todas", etiqueta: "Todas" },
    { valor: "cocina", etiqueta: "Cocina" },
    { valor: "climatizacion", etiqueta: "Climatización" },
    { valor: "oficina", etiqueta: "Oficina" },
  ];

  return (
    <section>
      <div className="buscador">
        <label htmlFor="buscador" className="form-label">
          Buscar producto por nombre
        </label>
        <input
          type="text"
          id="buscador"
          className="form-control"
          placeholder="Ej.: inducción, ventilador, monitor..."
          value={busqueda}
          onChange={(e) => onCambiarBusqueda(e.target.value)}
        />
      </div>

      <div className="filtros">
        {categorias.map(({ valor, etiqueta }) => (
          <button
            key={valor}
            type="button"
            className={`filtro ${categoriaActual === valor ? "activo" : ""}`}
            onClick={() => onCambiarCategoria(valor)}
          >
            {etiqueta}
          </button>
        ))}
      </div>
    </section>
  );
}
