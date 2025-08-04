import { Router } from 'express'
import * as controlador from './controlador.productos.mjs'
import cors from 'cors'

const productosRouter = Router();

productosRouter.get('/api/productos', controlador.getProductos);
productosRouter.get('/api/productos/:id', controlador.getProductosByID);


export default productosRouter;