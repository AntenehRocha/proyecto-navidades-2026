import express from 'express';
import dotenv from 'dotenv';
import {auth} from "./auth.js";
import {toNodeHandler} from "better-auth/node";
import cors from "cors";
import {enviarCorreoInicioSesion} from "./email.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: 'https://app.antenehrocha.xyz',
    credentials: true,
}));

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log(`el servidor esta escuchando en el puerto ${process.env.PORT}`);
});

app.post('/enviarCorreo', (req, res) => {
    const email = req.body.email;
    const asunto = req.body.asunto;
    enviarCorreoInicioSesion(email, asunto);
});