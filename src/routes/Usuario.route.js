import { Router } from "express";
import * as UsuarioCtr from "../controllers/Usuario.controller.js";

//// instanciamos el método router de express para poder crear las rutas
const router = Router();

router.get("/usuario/listartodos", UsuarioCtr.getUsuarios);
router.get("/usuario/listarporid/:id", UsuarioCtr.getUsuarioById);
router.post("/usuario/crear", UsuarioCtr.createUsuario);
router.delete("/usuario/eliminar/:id", UsuarioCtr.deleteUsuario);
router.put("/usuario/editar/:id", UsuarioCtr.updateUsuario);

export default router;
