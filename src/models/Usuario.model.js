//// importamos la conexión
import { db } from "./bdatos.js";

//// creamos el modulo : usando el paradigma de orientado a objetos
//// la clase Modelo correspondiente a usuario
export const usuarioModel = {
  //// Listar todos : aplicamos funciones asincronicas para aprovechar las promesas
  //// es decir, los hilos de ejecución
  findAll: async () => {
    const sql = "SELECT * FROM usuario ORDER BY apellidos";
    //// almacenamos la respuesta en un arreglo
    const [rows] = await db.query(sql);
    return rows;
  },
  //// Buscar por id, recibe el id como parametro
  findById: async (id) => {
    const sql = "SELECT * FROM usuario WHERE id = ?";
    //// almacenamos la respuesta en un arreglo
    const [rows] = await db.query(sql, [id]);
    return rows;
  },
  delete: async (id) => {
    const sql = "DELETE FROM usuario WHERE id = ?";
    const [rows] = await db.query(sql, [id]);
    return rows;
  },
  create: async (data) => {
    const sql = "INSERT INTO usuario SET ?";
    const [rows] = await db.query(sql, [data]);
    return rows;
  },
  updated: async (id, data) => {
    const sql = "UPDATE usuario SET ? WHERE id = ?";
    const [rows] = await db.query(sql, [data, id]);
    return rows;
  },
};
