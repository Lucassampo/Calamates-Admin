import { config } from 'dotenv';
import jwt from "jsonwebtoken"

config();
const key = process.env.JWT_KEY;

export function crearCookie(req, res, token) {
    res.cookie('token', token, {
        maxAge: 3600000,
        httpOnly: true,
        secure: true,
        sameSite: 'strict'
    });
}

export function verificarToken(req, res, next) {
    try {
        const { token } = req.cookies;
        jwt.verify(token, key, (err, data) => {
            if (err) return res.redirect('/auth/login');
            next();
        })
    } catch (error) {
        console.log(error);
        return res.redirect('/auth/login');
    }
}