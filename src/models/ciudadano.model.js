//// importamos la conexión
import { db } from "./bdatos.js";

//// activar el manejo de promesas (asincronicas)

//// creamos el modulo : usando el paradigma de orientado a objetos
//// la clase Modelo correspondiente a ciudadano
export const ciudadanoModel = {
  //// Listar todos : aplicamos funciones asincronicas para aprovechar las promesas
  //// es decir, los hilos de ejecución
  findAll: async () => {
    const sql = "SELECT * FROM ciudadano ORDER BY apellido";
    //// almacenamos la respuesta en un arreglo
    const [rows] = await db.query(sql);
    return rows;
  },
  //// Buscar por id, recibe el id como parametro
  findById: async (id) => {
    const sql = "SELECT * FROM ciudadano WHERE codigo = ?";
    //// almacenamos la respuesta en un arreglo
    const [rows] = await db.query(sql, [id]);
    return rows;
  },
  delete: async (id) => {
    const sql = "DELETE FROM ciudadano WHERE codigo = ?";
    const [rows] = await db.query(sql, [id]);
    return rows;
  },
  create: async (data) => {
    const sql = "INSERT INTO ciudadano SET ?";
    const [rows] = await db.query(sql, [data]);
    return rows;
  },
  updated: async (id, data) => {
    const sql = "UPDATE ciudadano SET ? WHERE codigo = ?";
    const [rows] = await db.query(sql, [data, id]);
    return rows;
  },
};
