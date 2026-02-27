//// controlador para ciudadano: encargado de escuchar y responder las peticiones
import { ciudadanoModel } from "../models/ciudadano.model.js";
export const getCiudadanos = async (req, res) => {
  //// código protegido con try catch
  try {
    const results = await ciudadanoModel.findAll();
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al listar los ciudadanos",
    });
  }
};

//// Buscar ciudadano por ID
export const getCiudadanosById = async (req, res) => {
  //// código protegido con try catch
  try {
    const results = await ciudadanoModel.findById(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al buscar el ciudadano",
    });
  }
};

//// Insertar en registro
export const createCiudadano = async (req, res) => {
  //// código protegido con try catch
  try {
    const data = {
      nombre: req.body.nombre,
      apellido: req.body.apellido,
      apodo: req.body.apodo,
      fecha_nacimiento: req.body.fecha_nacimiento,
      planeta_origen: req.body.planeta_origen,
      planeta_residencia: req.body.planeta_residencia,
      foto: req.body.foto,
      codigo_qr: req.body.codigo_qr,
      estado: req.body.estado,
    };
    const results = await ciudadanoModel.create(data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrio un error en la inserción",
    });
  }
};

export const deleteCiudadano = async (req, res) => {
  try {
    const results = await ciudadanoModel.delete(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrio un error al eliminar al ciudadano",
    });
  }
};

export const updateCiudadano = async (req, res) => {
  try {
    const data = {
      nombre: req.body.nombre,
      apellido: req.body.apellido,
      apodo: req.body.apodo,
      fecha_nacimiento: req.body.fecha_nacimiento,
      planeta_origen: req.body.planeta_origen,
      planeta_residencia: req.body.planeta_residencia,
      foto: req.body.foto,
      codigo_qr: req.body.codigo_qr,
      estado: req.body.estado,
    };
    const results = await ciudadanoModel.updated(req.params.id, data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrio un error al editar al ciudadano",
    });
  }
};