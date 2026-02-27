// crea una constante con el puerto local
// o el asignado en las variables de la aplicación
import app from "./app.js";
import  dotenv from "dotenv";
dotenv.config();
const port = 3000 || process.env.APP_PORT;

//// Encendemos el servicio, prendemos la API
app.listen(port, () => {
  console.log(`Servidor corriendo en localhost:${port}`);
  console.log(process.env); //// Todas las variables de entorno de env
  console.log(process.env.NUMBER_OF_PROCESSORS); //// Número de procesadores
  console.log(process.env.NODE); //// Ruta donde está instalado el node.js
  console.log(process.env.HOST); //// variable de host creada en el .env
});
