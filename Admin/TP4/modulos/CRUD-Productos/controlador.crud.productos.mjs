import { ObjectId } from 'mongodb';
import * as modelo from './modelo.crud.productos.mjs';
import { chequearCamposRequeridos, chequearCamposValidos, chequearTipoDato } from './validadores.mjs';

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


export const addProducto = async (req, res) => {
  const producto = req.body;
  if(!chequearCamposRequeridos(producto) || !chequearCamposValidos(producto) || !chequearTipoDato(producto))
    return res.status(400).json({mensaje: "Campos o valores invalidos"});
  try {
    const resultado = await modelo.addProducto(producto);
    res.json(resultado);
  } catch (error){
    console.log(`controlador: ${error.message}`);
    res.status(500).json({error:error.message});
  }
}

export const editProducto = async (req, res) => {
  const producto = req.body;
  const id = new ObjectId(req.params.id);
  if(!chequearCamposRequeridos(producto) || !chequearCamposValidos(producto) || !chequearTipoDato(producto))
    return res.status(400).json({mensaje: "Campos o valores invalidos"});
  try {
    const resultado = await modelo.editProucto(producto, id);
    res.json(resultado);
  } catch (error){
    console.log(`controlador: ${error.message}`);
    res.status(500).json({error:error.message});
  }
}

export const deleteProducto = async (req, res) => {
  const id = new ObjectId(req.params.id);
  try {
    const resultado = await modelo.deleteProducto(id);
    res.json(resultado);
  } catch (error){
    console.log(`controlador: ${error.message}`);
    res.status(500).json({error:error.message});
  }
}