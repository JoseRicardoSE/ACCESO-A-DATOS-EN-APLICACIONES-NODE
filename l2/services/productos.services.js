import {pool} from "../config/db.js";

export const obtenerProductos = async () => {
    const query = "SELECT * FROM productos ORDER BY id ASC";
    const resultado = await pool.query(query);

    return resultado.rows;
};

export const obtenerProductoPorId = async (id) => {
    const query = "SELECT * FROM productos WHERE id= $1";
    const values = [id];

    const resultado = await pool.query(query,values);

    return resultado.rows[0];
}

export const buscarProductosPorNombre = async (nombre) => {

    const query = "SELECT * FROM productos WHERE descripcion ILIKE $1 ORDER BY id ASC";

    const values = [`%${nombre}%`];

    const resultado = await pool.query (query, values);

    return resultado.rows;
};