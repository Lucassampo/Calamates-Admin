import express, { json } from 'express'
import cors from 'cors'
import { config } from 'dotenv'
import productosRouter from './modulos/productos/rutas.productos.mjs';
import productosCRUDRouter from './modulos/CRUD-Productos/rutas.crud.productos.mjs';
import cookieParser from 'cookie-parser';
import { verificarToken } from "./modulos/autenticacion/autenticacion.mjs";

import path from 'path';
import { fileURLToPath } from 'url';
import authRouter from './modulos/autenticacion/rutas.auth.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


config();
const PUERTO = process.env.PORT || 3000;
const app = express();

app.use(cors());

app.use(json());
app.use(cookieParser());



app.use(productosRouter);
app.use(productosCRUDRouter);
app.use(authRouter);


// Servir archivos estáticos
app.use('/admin/productos', verificarToken, express.static('./front/productos'));
app.use('/admin/agregar', verificarToken, express.static('./front/agregar'));
app.use('/admin/editar', verificarToken, express.static('./front/editar'));

// Servir login y pagina de registro
app.use('/auth/login', express.static('./auth/login'));
app.use('/auth/register', express.static('./auth/register'));


app.listen(PUERTO, () => {
  console.log(`App corriendo en el puerto ${PUERTO}`);
});
