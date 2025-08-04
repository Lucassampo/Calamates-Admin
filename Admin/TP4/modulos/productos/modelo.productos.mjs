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
    throw new Error('Algo salió mal');
  }
}


export const getProductosByID = async (id) => {
  try {
    const resultado = await coleccion.find({_id: id});
    const arregloDatos = await resultado.toArray();
    return arregloDatos;
  } catch (error) {
    console.log(`modelo: ${error}`);
    throw new Error('Algo salió mal');
  }
}

