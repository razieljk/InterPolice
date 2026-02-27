# BITACORA DEL PROYECTO

# HERRAMIENTAS DEL BACK

Gestor: mysql - mariaDB

express: framework de node.js => gestionar APIS usando protocolo HTTP
node.js: stamdalone - instalado en mi pc --> en consola: node -v
nodemon: plugin para usar en desarrollo - no se usa en producción
mysql2: gestionar las interacciones con la db - orm (sequelize)
cors: plugin para la gestión de CORS
.env: variables globales del proyecto (credenciales, rutas)

# HERRAMIENTAS DEL FRONT

CSS: framework Bootstrap5
Bundler: Vite -- (webpack)
vanilla JS

# PASO A PASO BACKEND

- Inicializar el proyecto con Node.js - npm init
- Instalar los paquetes requeridos - npm install nodemon mysql2 cors env express
- Configurar el control de versiones del código: crear el .gitignore
- Iniciar el seguimiento del repositorio: git init, git add .
- Creamos el repo en la nube: GitHub
- Conectamos el repo de la nube con el repo local: git remote add https://github.com/Angel121954/proyecto_interpolice
- Hacemos la primer actualización local y remota
  local: git commit . -m "Inicio del proyecto"
  remota: git push -u origin master
- Revisión del package.json: verificamos las dependencias
- Modificamos el package para ejecución del proyecto
  "start": "node index.js", esté es modo producción
  "dev": "nodemon index.js", esté es modo desarrollo

## Codificación del proyecto

- Crear el archivo principal: index.js
- Configurar los plugins: nodemon, cors, hacer la primer prueba
  npm run dev (modo desarrollador) npm start (modo producción)

## Creación del modulo a la base de datos

- Importamos la librería mysql2 y hacemos la conexión de acuerdo al código

# Codificación del código

## Implementación de arquitectura por capas (N-TIER)

Controllers: Controlador del modulo, maneja la lógica de peticiones y respuestas
Routes: Se encarga de construir los endpoints o rutas de la api, en ella podemos inyectar los middlewares
Models: Se encargan de la interacción (consultas) con el SGBD, implementa la lógica del negocio

Capas de soporte:
Middlewares: Capa intermedia entre el cliente y la api (ejemplo válidar token, válidar IP por cors)
Helpers: Ayudas, ayudantes, clases o funciones reusables del sistema, por ejemplo un sistema de errores

## Configuración de Variables de Entorno / Globales

Sirven para mejorar la confidencialidad, mejor mantebilidad
en Node.js se manejan como las variables .env
instalar el paquete dotenv y configurarlo (nota Nodejs ya lo implementa nativo)
- npm i dotenv
- crear archivo .env en la raiz del proyecto
- ver el ejemplo de archivo .env (crear estilo constantes)ff
