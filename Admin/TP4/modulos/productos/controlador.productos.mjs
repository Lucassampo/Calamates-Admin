import { ObjectId } from 'mongodb';
import * as modelo from './modelo.productos.mjs';




export const getProductos = async (req, res) => {
  try {
    const datos = await modelo.getProductos();
    res.status(200).json(datos);
  } catch (error) {
    res.status(500).json({error:error});
  }
}

export const getProductosByID = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const datos = await modelo.getProductosByID( id );
    if( datos.length > 0) return res.status(200).json(datos);
    else return res.status(404).json({mensaje: 'Producto no encontrado'})
  } catch (error) {
    console.log(`controlador: ${error}`);
    res.status(500).json({error:error});
  }
}


