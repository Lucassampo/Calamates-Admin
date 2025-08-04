import { chequearTipoDato, chequearCamposValidos, chequearCamposRequeridos } from "./validadores.mjs";
import * as modelo from './modelo.auth.mjs';
import { crearCookie } from "./autenticacion.mjs";
import jwt from "jsonwebtoken"

const key = process.env.JWT_KEY;

export const login = async (req, res) => {
  const usuario = req.body;

  // Validación de campos
  if (
    !chequearCamposRequeridos(usuario) ||
    !chequearCamposValidos(usuario) ||
    !chequearTipoDato(usuario)
  ) {
    return res.status(400).json({ mensaje: "Campos o valores inválidos" });
  }

  try {
    const resultado = await modelo.login(usuario);

    if (resultado !== false) {
      //crear token
      
      try {
        jwt.sign(resultado, key, {expiresIn: '1h'}, (err, token) =>{
          if(err) return res.redirect('/auth/login');

          //crear cookie
          crearCookie(req, res, token);
          // return res.redirect('/#/productos/home');
          return res.json({redirect:'/#/productos/home'});
        })
      } catch (error) {
        return res.redirect('/auth/login');
      }
    } else {
      return res.status(401).json({ mensaje: "Credenciales incorrectas" });
    }

  } catch (error) {
    console.error("Error al intentar loguear:", error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};


export const register = async (req, res) => {
  const usuario = req.body;

  // Validaciones de campos
  if (
    !chequearCamposRequeridos(usuario) ||
    !chequearCamposValidos(usuario) ||
    !chequearTipoDato(usuario)
  ) {
    return res.status(400).json({ mensaje: "Campos o valores inválidos" });
  }

  try {
    const resultado = await modelo.register(usuario);

    if (resultado) {
      return res.status(201).json({ mensaje: "Usuario registrado con éxito" });
    } else {
      return res.status(409).json({ mensaje: "El usuario ya existe" });
    }

  } catch (error) {
    console.error("Error en registro:", error.message);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};