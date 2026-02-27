//// API REST: GET, POST, PUT, DELETE = express
//// Importamos la librería express
import express from "express"; //// ES6
import cors from "cors";
import ciudadanoRutas from "./src/routes/ciudadano.route.js";
import usuarioRutas from "./src/routes/usuario.route.js";

//// Instanciamos la librería en un objeto app
const app = express();
app.use(express.json());
app.use(cors());

// rutas
app.use("/api", ciudadanoRutas);
app.use("/api", usuarioRutas);

export default app;
