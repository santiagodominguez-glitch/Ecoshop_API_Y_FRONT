// =============================================================
// CAPA 2 · SERVICIOS: productoServicio.js
// Reglas del negocio: calculo del ahorro energetico mensual
// y validacion de datos de productos. No sabe de HTTP ni SQL.
// =============================================================

import * as repositorio from "../repositorios/productoRepositorio.js";

const TARIFA_KWH = 950;
const DIAS_MES = 30;
const CATEGORIAS_VALIDAS = ["cocina", "climatizacion", "oficina"];

function conAhorro(producto) {
    const ahorroKwhMes = ((producto.wattsAntes - producto.wattsDespues) * producto.horasDia * DIAS_MES) / 1000;
    const ahorroPesosMes = Math.round(ahorroKwhMes * TARIFA_KWH);
    return {
        ...producto,
        ahorroKwhMes: Number(ahorroKwhMes.toFixed(2)),
        ahorroPesosMes
    };
}

function validar(datos) {
    const errores = [];

    if (typeof datos.nombre !== "string" || datos.nombre.trim() === "") {
        errores.push("El nombre del producto es obligatorio.");
    }
    if (typeof datos.categoria !== "string" || !CATEGORIAS_VALIDAS.includes(datos.categoria.trim().toLowerCase())) {
        errores.push(`La categoria debe ser una de: ${CATEGORIAS_VALIDAS.join(", ")}.`);
    }
    if (typeof datos.precio !== "number" || Number.isNaN(datos.precio) || datos.precio <= 0) {
        errores.push("El precio debe ser un numero mayor que 0.");
    }
    if (typeof datos.wattsAntes !== "number" || Number.isNaN(datos.wattsAntes) || datos.wattsAntes <= 0) {
        errores.push("Los watts del equipo anterior deben ser un numero mayor que 0.");
    }
    if (typeof datos.wattsDespues !== "number" || Number.isNaN(datos.wattsDespues) || datos.wattsDespues < 0) {
        errores.push("Los watts del equipo nuevo deben ser un numero mayor o igual que 0.");
    }
    if (
        typeof datos.wattsAntes === "number" &&
        typeof datos.wattsDespues === "number" &&
        datos.wattsDespues > datos.wattsAntes
    ) {
        errores.push("Los watts del equipo nuevo no pueden superar a los del equipo anterior.");
    }
    if (typeof datos.horasDia !== "number" || Number.isNaN(datos.horasDia) || datos.horasDia <= 0 || datos.horasDia > 24) {
        errores.push("Las horas de uso al dia deben estar entre 0 y 24.");
    }

    return errores;
}

export function listarProductos(categoria) {
    const filtro = categoria && categoria !== "todas" ? categoria.trim().toLowerCase() : undefined;
    return repositorio.listar(filtro).map(conAhorro);
}

export function obtenerProducto(id) {
    const idNum = Number(id);
    if (!Number.isInteger(idNum) || idNum <= 0) {
        return undefined;
    }
    const producto = repositorio.buscarPorId(idNum);
    return producto ? conAhorro(producto) : undefined;
}

export function crearProducto(datos) {
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }
    const nuevo = {
        nombre: datos.nombre.trim(),
        categoria: datos.categoria.trim().toLowerCase(),
        precio: datos.precio,
        wattsAntes: datos.wattsAntes,
        wattsDespues: datos.wattsDespues,
        horasDia: datos.horasDia
    };
    const creado = repositorio.crear(nuevo);
    return { producto: conAhorro(creado) };
}

export function actualizarProducto(id, datos) {
    const idNum = Number(id);
    if (!Number.isInteger(idNum) || idNum <= 0) {
        return {};
    }
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }
    const cambios = {
        nombre: datos.nombre.trim(),
        categoria: datos.categoria.trim().toLowerCase(),
        precio: datos.precio,
        wattsAntes: datos.wattsAntes,
        wattsDespues: datos.wattsDespues,
        horasDia: datos.horasDia
    };
    const actualizado = repositorio.actualizar(idNum, cambios);
    return actualizado ? { producto: conAhorro(actualizado) } : {};
}

export function eliminarProducto(id) {
    const idNum = Number(id);
    if (!Number.isInteger(idNum) || idNum <= 0) {
        return false;
    }
    return repositorio.eliminar(idNum);
}
