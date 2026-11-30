// =============================================================
// crearBd.js: crea api/datos/tienda.db a partir de esquema.sql
// Se ejecuta con: npm run crear-bd
// =============================================================

import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const archivoSql = new URL("../datos/esquema.sql", import.meta.url);
const archivoBd = new URL("../datos/tienda.db", import.meta.url);

const sql = readFileSync(archivoSql, "utf8");
const bd = new DatabaseSync(archivoBd);
bd.exec(sql);

const fila = bd.prepare("SELECT COUNT(*) AS total FROM productos").get();
console.log(`Base de datos creada en api/datos/tienda.db con ${fila.total} productos.`);
bd.close();
