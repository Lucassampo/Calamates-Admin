import { config } from 'dotenv';
import bd from '../conexion.bd.mjs';
import bcrypt from 'bcryptjs'


config();

const coleccion = bd.collection(process.env.AUTH_COLECCION);

export const login = async (usuario) => {
  try {
    const { nombre, pass } = usuario;
    const usuarioExistente = await coleccion.findOne({ nombre });

    if (!usuarioExistente) return false;

    const hash = usuarioExistente.pass;
    const coincide = await bcrypt.compare(pass, hash);
    if(coincide) return { 
      id: usuarioExistente._id,
      nombre: usuarioExistente.nombre
    }
    return false; // true si la contraseña es correcta, false si no

  } catch (error) {
    throw new Error(error.message); // .message para evitar error en cadena
  }
};


export const register = async (usuario) => {
  try {
    const { nombre, pass } = usuario;

    const usuarioExistente = await coleccion.findOne({ nombre });
    if (usuarioExistente) return false;

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(pass, salt);

    const nuevoUsuario = {
      nombre,
      pass: hash
    };

    const resultado = await coleccion.insertOne(nuevoUsuario);
    return resultado.acknowledged && resultado.insertedId;

  } catch (error) {
    throw new Error("Fallo en el registro: " + error.message);
  }
};

