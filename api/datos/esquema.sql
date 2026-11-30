-- =============================================================
-- esquema.sql: Base de datos SQLite de Ecoshop
-- Crea las tablas productos y pedidos y carga los 9 productos
-- de 3 categorias: cocina, climatizacion y oficina.
-- Se ejecuta con: npm run crear-bd (desde la carpeta api/)
-- =============================================================

DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS productos;

CREATE TABLE productos (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre        TEXT    NOT NULL,
    categoria     TEXT    NOT NULL,
    precio        REAL    NOT NULL,
    wattsAntes    REAL    NOT NULL,
    wattsDespues  REAL    NOT NULL,
    horasDia      REAL    NOT NULL
);

CREATE TABLE pedidos (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente       TEXT    NOT NULL,
    fecha         TEXT    NOT NULL,
    total         REAL    NOT NULL,
    detalle       TEXT    NOT NULL
);

INSERT INTO productos (nombre, categoria, precio, wattsAntes, wattsDespues, horasDia) VALUES
('Estufa de inducción 2 puestos', 'cocina', 450000, 3000, 1800, 1.5),
('Hervidor eléctrico eficiente', 'cocina', 85000, 2000, 1200, 0.5),
('Microondas inverter', 'cocina', 380000, 1500, 900, 0.7),
('Ventilador de techo DC', 'climatizacion', 320000, 75, 30, 8),
('Aire acondicionado inverter 12000 BTU', 'climatizacion', 1950000, 1400, 700, 6),
('Ventilador de pedestal DC', 'climatizacion', 190000, 60, 25, 6),
('Monitor LED 24 pulgadas', 'oficina', 420000, 55, 18, 8),
('Portátil eficiente', 'oficina', 2300000, 250, 45, 8),
('Enchufe inteligente con medidor Wi-Fi', 'oficina', 39000, 8, 0, 24);
