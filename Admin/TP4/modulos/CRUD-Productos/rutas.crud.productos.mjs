import { Router } from 'express'
import * as controlador from './controlador.crud.productos.mjs'

const productosCRUDRouter = Router();

productosCRUDRouter.get('/api/admin/productos', controlador.getProductos);
productosCRUDRouter.get('/api/admin/productos/:id', controlador.getProductosByID);
productosCRUDRouter.post('/api/admin/productos', controlador.addProducto);
productosCRUDRouter.put('/api/admin/productos/:id', controlador.editProducto);
productosCRUDRouter.delete('/api/admin/productos/:id', controlador.deleteProducto);

export default productosCRUDRouter;