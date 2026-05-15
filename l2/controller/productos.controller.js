import { obtenerProductos, obtenerProductoPorId, buscarProductosPorNombre } from "../services/productos.services.js";

// GET /productos
export const getProductos = async (req, res) => {
    try {
        const productos = await obtenerProductos();
        res.status(200).json(productos);
    }catch(error){
        console.error(`Error al obtener productos: ${error.message}`);

        res.status(500).json({
            mensaje: "Error interno en el servidor",
        });
    }
};


//GET /productos/:id
export const getProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const producto = await obtenerProductoPorId(id);

    if (!producto) {
      return res.status(404).json({
        mensaje: "No existe un producto con ese id",
      });
    }

    res.status(200).json(producto);
  } catch (error) {
    console.error(`Error al obtener producto por id ${error.message}`);

    res.status(500).json({
      mensaje: "Error interno en el servidor",
    });
  }
};

//GET /productos/buscar/:nombre
export const getProductoPorNombre = async (req,res) => {
    try {
        const { nombre } = req.params;
        const productos = await buscarProductosPorNombre(nombre);

        if(productos.length === 0){
            return res.status(404).json({
                mensaje: "No existe productos con ese nombre",
            });
        }
        res.status(200).json(productos);
    } catch (error) {
        console.error(`Error al buscar productos: ${error.message}`);

        res.status(500).json({
            mensaje: "Error en el intento en el servidor",
        });
    }
};