import { obtenerProductos, obtenerProductoPorId, buscarProductosPorNombre, crearProducto } from "../services/productos.services.js";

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


//metodo: POST  ruta: /productos
export const postProducto = async (req, res) => {
    try {
    
    const { descripcion, cantidad} = req.body;
    if(!descripcion || !cantidad){
        res.status(400).json({
            mensaje: "Faltan datos obligatorios: descripcion o cantidad",
        });
    }

    const cantidadNumero = Number(cantidad);

    if(Number.isNaN(cantidadNumero)){
        return res.status(400).json({
            mensaje: "La cantidad debe ser un valor numerico",
        })
    }

    const nuevoProducto = await crearProducto({
        descripcion,
        cantidad: cantidadNumero,
    });

    res.status(201).json({
        mensaje: "Producto fue creado correctamente",
        producto: nuevoProducto,
    });

    } catch (error) {
        console.error(`Error al crear el producto ${error.message}`);
        
        res.status(500).json({
            mensaje: "Error interno en el servidor",
        });
    }
};

// PUT  /productos/:1

export const putProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { descripcion, cantidad } = req.body;

    const idNumero = Number(id);

    if (Number.isNaN(idNumero)) {
      return res.status(400).json({
        mensaje: "El id debe ser un número válido"
      });
    }

    if (!descripcion || cantidad === undefined) {
      return res.status(400).json({
        mensaje: "La descripción y la cantidad son obligatorias: descripcion o cantidad"
      });
    }

    const cantidadNumero = Number(cantidad);

    if (Number.isNaN(cantidadNumero)) {
        return res.status(400).json({
        mensaje: "La cantidad debe ser un valor Numerico",
        });
    }
//////////////////////////////////// falta el tema de insertar datos 

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};