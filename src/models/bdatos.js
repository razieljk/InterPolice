//// Modulo para conexión a la base de datos
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();
let conexion;
try {
  conexion = mysql.createPool({
    host: process.env.HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_BASE,
    port: process.env.APP_PORT,
    waitFormConnection: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
  const conexionGlobal = conexion.getConnection();
  conexionGlobal.release();
} catch (error) {
  console.log(`Ha ocurrido un error en la conexión: ${error.message}`); //// Message trae el texto de la bd, especifico
}
export const db = conexion;
