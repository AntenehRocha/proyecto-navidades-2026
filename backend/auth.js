import {betterAuth} from "better-auth";
import {Pool} from "pg";
import dotenv from "dotenv";
import {createAuthMiddleware} from "better-auth/api";
import {enviarCorreoInicioSesion} from "./email.js";

dotenv.config();

export const auth = betterAuth({
    database: new Pool({
        connectionString: process.env.DATABASE_URL,
    }),

    trustedOrigins: ['https://app.antenehrocha.xyz'],

    /**

     hooks: {
     after: createAuthMiddleware(async (ctx) => {
     if (ctx.path === "/sign-in/email" && ctx.context.newSession) {
     console.log('inicio de sesion correcto');
     await enviarCorreoInicioSesion(
     ctx.context.newSession.user.email,
     'Nuevo inicio de sesión'
     );
     }
     })
     },

     */

    emailAndPassword: {
        enabled: true,
    }
});