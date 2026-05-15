import { Router } from "express";

import {
    getProductos,
    getProductoPorId,
    getProductoPorNombre,
} from "../controller/productos.controller.js";

const router = Router();

//GET /productos
router.get("/", getProductos);

//Get /productos/:id
router.get("/:id", getProductoPorId);

//GET /productos/buscar/:nombre
router.get("/buscar/:nombre", getProductoPorNombre);

export default router;

