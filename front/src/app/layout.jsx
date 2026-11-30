import "./globals.css";
import PiePagina from "../componentes/PiePagina";

export const metadata = {
  title: "Ecoshop · Equipos que ahorran energía",
  description:
    "Tienda en línea de equipos eficientes para pagar menos en tiempos de El Niño.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
        />
      </head>
      <body className="contenedor">
        {children}
        <PiePagina />
      </body>
    </html>
  );
}
