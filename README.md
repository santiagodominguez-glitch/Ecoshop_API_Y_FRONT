# Ecoshop · Actividad 3 (Aplicación Web Completa)

Proyecto individual desarrollado por **Santiago Dominguez** para la **Actividad 3 de Ingeniería Web I**. Evoluciona la tienda **Ecoshop** de la Evidencia 2 hacia una arquitectura completa en dos partes: una **API REST en capas** con Node.js, Express y SQLite (`api/`), y un **frontend** con Next.js y React en exportación estática (`front/`).

---

## Estructura del proyecto

```text
ecoshop-actividad3/
├── api/                        # Backend: Node.js + Express + SQLite (node:sqlite)
│   ├── datos/                  # Script SQL (esquema.sql) y archivo tienda.db (generado)
│   ├── src/
│   │   ├── repositorios/       # Capa 3: consultas SQL (única capa con SQL)
│   │   ├── servicios/          # Capa 2: reglas de negocio (validaciones y cálculo de ahorro)
│   │   ├── rutas/              # Capa 1: endpoints HTTP y códigos de estado JSON
│   │   ├── crearBd.js          # Script para inicializar api/datos/tienda.db
│   │   └── servidor.js         # Punto de entrada de la API (puerto 3001)
│   ├── pruebas.http            # Colección de pruebas para REST Client (VS Code)
│   ├── .gitignore
│   └── package.json
├── front/                      # Frontend: Next.js 16.4.3 + React (exportación estática)
│   ├── src/
│   │   ├── app/                # Páginas: / (inicio), /catalogo, /admin, /nosotros, /contacto
│   │   ├── componentes/        # Encabezado, TarjetaProducto, Filtros, Carrito, PiePagina
│   │   └── lib/api.js          # Funciones fetch (async/await) hacia la API
│   ├── next.config.mjs         # Configurado con output: "export"
│   ├── .gitignore
│   └── package.json
├── .gitignore
└── README.md
```

---

## Requisitos previos

- **Node.js v22 o superior** (incluye `node:sqlite` de forma nativa; no se usa Docker ni se instala SQLite aparte).
- **npm** (incluido con Node.js).

Comprueba las versiones en la terminal:

```bash
node -v
npm -v
```

---

## Paso 1: Instalar y ejecutar el Backend (`api/`)

1. Abre una terminal y entra a la carpeta `api`:

```bash
cd api
```

2. Instala las dependencias (`express` y `cors`):

```bash
npm install
```

3. Crea la base de datos SQLite (`api/datos/tienda.db`) con las tablas `productos` y `pedidos` y los 9 productos iniciales de Ecoshop (3 categorías: cocina, climatización y oficina):

```bash
npm run crear-bd
```

4. Inicia el servidor de la API en modo desarrollo (puerto `3001`):

```bash
npm run dev
```

La API quedará disponible en `http://localhost:3001`.

### Endpoints disponibles

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/productos` | Lista todos los productos (soporta filtro opcional `?categoria=cocina`) |
| `GET` | `/api/productos/:id` | Devuelve un producto por ID, o `404` si no existe |
| `POST` | `/api/productos` | Crea un producto nuevo (`201`), con validación (`400` si hay errores) |
| `PUT` | `/api/productos/:id` | Actualiza un producto existente (`200`), `400` o `404` |
| `DELETE` | `/api/productos/:id` | Elimina un producto (`204`), o `404` si no existe |
| `POST` | `/api/pedidos` | Guarda un pedido con el nombre del cliente y los productos del carrito (`201`) |
| `GET` | `/api/pedidos` | Lista los pedidos registrados (`200`) |

> Puedes probar todos los endpoints directamente desde VS Code usando el archivo `api/pruebas.http` con la extensión **REST Client**.

---

## Paso 2: Instalar y ejecutar el Frontend (`front/`)

1. Abre una **segunda terminal** (dejando la API encendida en la primera) y entra a la carpeta `front`:

```bash
cd front
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el frontend en modo desarrollo:

```bash
npm run dev
```

Abre `http://localhost:3000` en el navegador.

### Exportación estática (`output: "export"`)

El proyecto está configurado en `front/next.config.mjs` con `output: "export"` (sin Server Actions ni `use cache`). Para generar los archivos estáticos HTML, CSS y JS en `front/out/`:

```bash
npm run build
```

---

## Seguridad de dependencias (`npm audit`)

- En `front/package.json` se fijó la versión exacta `"next": "16.4.3"` (sin el prefijo `^`), que incluye los parches de seguridad publicados en octubre de 2026 (corregidos desde la versión 16.4.1).
- No se utilizan Server Actions ni `use cache`.
- Para verificar que haya **0 vulnerabilidades críticas o altas**, ejecuta en ambas carpetas:

```bash
cd api && npm audit
cd ../front && npm audit
```

Si aparece alguna vulnerabilidad en una dependencia transitiva, actualiza la dependencia o ejecuta `npm audit fix` y documenta el ajuste realizado aquí.
