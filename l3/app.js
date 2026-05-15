/*import { buscarProductosPorNombre, obtenerProductoPorId, obtenerProductos } from "./services/productos.services.js"
import { pool } from "./config/db.js"

 const main = async () => {
    try {
        const productos = await obtenerProductos();
        console.log("Listado de productos");
        console.table(productos);

        /* const producto = await obtenerProductoPorId (5);
        console.log("====== Producto encontrado por ID ======");
        console.table([producto]); 
        
        const nombreProducto = await buscarProductosPorNombre("HD");
        console.log("======Productos encontrados por nombre======");
        console.table(nombreProducto);

        
        
    } catch (error) {
        console.error(`Error al consultar productos: ${error.message}`);
    } finally {
        await pool.end();
        console.log("Conexion cerrada. ");
        
    }
};

main(); */

import express from "express";
import productosRoutes from "./routes/productos.routes.js";

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (req,res) => {
    res.send("Servidor funcionando correctamente");
});

app.use("/productos", productosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    
});
