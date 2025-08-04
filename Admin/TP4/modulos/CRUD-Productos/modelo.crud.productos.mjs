import { config } from 'dotenv';
import bd from '../conexion.bd.mjs';

config();

const coleccion = bd.collection(process.env.COLECCION)

export const getProductos = async () => {
  try {
    const resultado = await coleccion.find();
    const arregloDatos = await resultado.toArray();
    return arregloDatos;
  } catch (error) {
    console.log(`modelo: ${error.message}`);
    throw new Error('Algo salió mal');
  }
}

export const getProductosByID = async (id) => {
  try {
    const resultado = await coleccion.find({ _id: id });
    const arregloDatos = await resultado.toArray();
    return arregloDatos;
  } catch (error) {
    console.log(`modelo: ${error.message}`);
    throw new Error('Algo salió mal');
  }
}

export const addProducto = async (producto) => {
  try {
    const resultado = await coleccion.insertOne(producto);
    if (resultado.acknowledged && resultado.insertedId) return { "idNuevo": resultado.insertedId };
    else return { mensaje: "No se agrego ningun producto" };
  } catch (error) {
    console.log(`modelo: ${error.message}`);
    throw new Error('Algo salió mal');
  }
}

export const editProucto = async (producto, id) => {
  try {
    const resultado = await coleccion.updateOne({_id: id}, {$set: producto});
    if (resultado.acknowledged && resultado.modifiedCount > 0) return { "mensaje": "Producto actualizado" };
    else return { mensaje: "No se modificó ningún producto" };
  } catch (error) {
    console.log(`modelo: ${error.message}`);
    throw new Error('Algo salió mal');
  }
}

export const deleteProducto = async (id) => {
  try {
    const resultado = await coleccion.deleteOne({_id: id});
    if (resultado.acknowledged && resultado.deletedCount > 0) return { "mensaje": "Producto eliminado" };
    else return { mensaje: "No se eliminó ningún producto" };
  } catch (error) {
    console.log(`modelo: ${error.message}`);
    throw new Error('Algo salió mal');
  }
}
