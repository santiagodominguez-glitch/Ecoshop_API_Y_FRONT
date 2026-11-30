import Encabezado from "../../componentes/Encabezado";

export default function NosotrosPage() {
  return (
    <>
      <Encabezado
        titulo="Nosotros"
        subtitulo="Las personas detrás de Ecoshop."
      />
      <main>
        <section>
          <h2>El equipo de Ecoshop</h2>
          <p>
            Ecoshop es un proyecto de Ingeniería Web I creado para ayudar a
            pagar menos energía.
          </p>
          <div className="tarjetas integrantes">
            <article className="tarjeta">
              <div className="avatar">SD</div>
              <h3>Santiago Dominguez</h3>
              <p className="rol">Rol: Desarrollador completo del proyecto</p>
              <p>
                Desarrolló el proyecto completo de manera individual: la base de
                datos SQLite, la API REST en capas con Node.js y Express, y el
                frontend en React y Next.js.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
