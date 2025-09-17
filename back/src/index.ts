import "reflect-metadata";

import { port } from './config/envs.js';
import app from './services/server.js';
import { AppDataSource } from "./config/data-sources.js";

AppDataSource.initialize()
     .then(() => {
    console.log('Conexión a la base de datos exitosa');
    // Aquí puedes iniciar tu servidor Express, por ejemplo:
    app.listen(port, () => {
      console.log(`Servidor escuchando en el puerto ${port}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar a la base de datos:', error);
  });