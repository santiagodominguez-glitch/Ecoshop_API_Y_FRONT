import Link from "next/link";
import Encabezado from "../componentes/Encabezado";

export default function InicioPage() {
  return (
    <>
      <Encabezado
        titulo="Energía que rinde"
        subtitulo="Equipos eficientes para pagar menos en tiempos de El Niño."
      />
      <main>
        <div className="alerta-aviso" role="alert">
          <strong>Hora pico:</strong> de 6 a 9 de la noche la energía llegó a
          costar 1.612 COP/kWh en septiembre de 2026.
        </div>

        <section id="intro">
          <h2>El Niño 2026 y tu factura de energía</h2>
          <p>
            En 2026 llegó un <strong>El Niño fuerte</strong>: llueve menos,
            bajan los embalses y la energía se encarece. El precio de bolsa pasó
            de <strong>212 COP/kWh</strong> en enero a{" "}
            <strong>942 COP/kWh</strong> en agosto: se multiplicó por{" "}
            <strong>4,4</strong>.
          </p>
          <p>
            Un equipo viejo gasta la misma energía de siempre, pero ahora cada
            kWh cuesta mucho más. Cambiarlo por uno eficiente es la forma más
            directa de pagar menos.
          </p>
        </section>

        <section>
          <h2>Las cifras del alza</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <p className="cifra">212 COP/kWh</p>
              <p>Precio de bolsa en enero de 2026, antes del fenómeno.</p>
            </article>
            <article className="tarjeta">
              <p className="cifra">942 COP/kWh</p>
              <p>
                Precio de bolsa en agosto de 2026, con El Niño en su punto
                fuerte.
              </p>
            </article>
            <article className="tarjeta">
              <p className="cifra">1.612 COP/kWh</p>
              <p>
                Precio en la hora pico (6 a 9 de la noche) en septiembre de
                2026.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2>Por qué conviene un equipo eficiente</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <h3>Paga menos</h3>
              <p>
                Un monitor LED de 18 W reemplaza a uno de 55 W y gasta 67 %
                menos.
              </p>
            </article>
            <article className="tarjeta">
              <h3>Recupera la inversión</h3>
              <p>
                Con lo que ahorra cada mes, el equipo se paga solo en pocos
                meses.
              </p>
            </article>
            <article className="tarjeta">
              <h3>Cuida los embalses</h3>
              <p>
                Menos demanda en la hora pico significa menos plantas térmicas
                encendidas.
              </p>
            </article>
          </div>
          <Link className="btn-ecoshop" href="/catalogo">
            Ver el catálogo
          </Link>
        </section>
      </main>
    </>
  );
}
