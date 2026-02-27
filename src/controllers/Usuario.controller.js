//// controlador para usuario: encargado de escuchar y responder las peticiones
import { usuarioModel } from "../models/usuario.model.js";

//// Listar todos los usuarios
export const getUsuarios = async (req, res) => {
  //// código protegido con try catch
  try {
    const results = await usuarioModel.findAll();
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al listar los usuarios",
    });
  }
};

//// Buscar usuario por ID
export const getUsuarioById = async (req, res) => {
  //// código protegido con try catch
  try {
    const results = await usuarioModel.findById(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al buscar el usuario",
    });
  }
};

//// Insertar en registro
export const createUsuario = async (req, res) => {
  //// código protegido con try catch
  try {
    const data = {
      nombre: req.body.nombre,
      apellidos: req.body.apellidos,
      email: req.body.email,
      pass: req.body.pass,
      avatar: req.body.avatar,
      rol: req.body.rol,
    };
    const results = await usuarioModel.create(data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrio un error en la inserción",
    });
  }
};

//// Eliminar usuario por ID
export const deleteUsuario = async (req, res) => {
  try {
    const results = await usuarioModel.delete(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrio un error al eliminar el usuario",
    });
  }
};

//// Actualizar usuario por ID
export const updateUsuario = async (req, res) => {
  try {
    const data = {
      nombre: req.body.nombre,
      apellidos: req.body.apellidos,
      email: req.body.email,
      pass: req.body.pass,
      avatar: req.body.avatar,
      rol: req.body.rol,
    };
    const results = await usuarioModel.updated(req.params.id, data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrio un error al editar el usuario",
    });
  }
};