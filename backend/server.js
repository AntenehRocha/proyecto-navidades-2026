import express from 'express';
import dotenv from 'dotenv';
import {auth} from "./auth.js";
import {toNodeHandler} from "better-auth/node";

dotenv.config();

const app = express();

app.use(express.json());

app.all('/api/auth/*splat', toNodeHandler(auth));

app.listen(process.env.PORT, () => {
    console.log(`el servidor esta escuchando en el puerto ${process.env.PORT}`);
});