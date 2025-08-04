import { Router } from 'express'
import * as controlador from './controlador.auth.mjs';
import { verificarToken } from './autenticacion.mjs';

const authRouter = Router();

authRouter.post('/api/auth/login', controlador.login);
authRouter.post('/api/auth/register', controlador.register);

authRouter.get('/api/auth/logout', (req, res) => {
    console.log('LUCAS')
    res.cookie('token', '', {
        maxAge: 0,
    });
    res.sendStatus(200);
});

export default authRouter;