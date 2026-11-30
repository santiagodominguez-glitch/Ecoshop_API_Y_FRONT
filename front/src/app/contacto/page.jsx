"use client";

import { useState } from "react";
import Encabezado from "../../componentes/Encabezado";

export default function ContactoPage() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [asunto, setAsunto] = useState("Quiero una cotización");
  const [mensaje, setMensaje] = useState("");
  const [aviso, setAviso] = useState("");

  function manejarEnvio(e) {
    e.preventDefault();
    setAviso(
      `¡Gracias, ${nombre}! Recibimos tu mensaje y te responderemos pronto.`
    );
    setNombre("");
    setCorreo("");
    setTelefono("");
    setCiudad("");
    setAsunto("Quiero una cotización");
    setMensaje("");
  }

  return (
    <>
      <Encabezado
        titulo="Contacto"
        subtitulo="Escríbenos: respondemos pronto."
      />
      <main>
        <section>
          <h2>Escríbenos</h2>
          <p>
            Cuéntanos qué equipo quieres cambiar y te ayudamos a calcular el
            ahorro.
          </p>
          <form onSubmit={manejarEnvio} className="formulario">
            <label htmlFor="nombre" className="form-label">
              Nombre completo
            </label>
            <input
              type="text"
              id="nombre"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <label htmlFor="correo" className="form-label">
              Correo electrónico
            </label>
            <input
              type="email"
              id="correo"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />

            <label htmlFor="telefono" className="form-label">
              Teléfono
            </label>
            <input
              type="tel"
              id="telefono"
              className="form-control"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />

            <label htmlFor="ciudad" className="form-label">
              Ciudad
            </label>
            <input
              type="text"
              id="ciudad"
              className="form-control"
              value={ciudad}
              onChange={(e) => setCiudad(e.target.value)}
            />

            <label htmlFor="asunto" className="form-label">
              Asunto
            </label>
            <select
              id="asunto"
              className="form-control"
              value={asunto}
              onChange={(e) => setAsunto(e.target.value)}
            >
              <option>Quiero una cotización</option>
              <option>Tengo una pregunta sobre un producto</option>
              <option>Quiero calcular mi ahorro</option>
            </select>

            <label htmlFor="mensaje" className="form-label">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              className="form-control"
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              required
            />

            <button type="submit" className="btn-ecoshop mt-3">
              Enviar mensaje
            </button>
          </form>
          {aviso && <div className="alerta-exito">{aviso}</div>}
        </section>
      </main>
    </>
  );
}
