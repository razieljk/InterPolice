import { Router } from "express";
import * as CiudadanoCtr from "../controllers/ciudadano.controller.js";

//// instanciamos el método router de express para poder crear las rutas
const router = Router();

router.get("/ciudadano/listartodos", CiudadanoCtr.getCiudadanos);
router.get("/ciudadano/listarporid/:id", CiudadanoCtr.getCiudadanosById);
router.post("/ciudadano/crear", CiudadanoCtr.createCiudadano);
router.delete("/ciudadano/eliminar/:id", CiudadanoCtr.deleteCiudadano);
router.put("/ciudadano/editar/:id", CiudadanoCtr.updateCiudadano);

export default router;
