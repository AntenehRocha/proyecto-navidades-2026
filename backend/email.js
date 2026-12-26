import {Resend} from 'resend';

export async function enviarCorreoInicioSesion(destinatario, asunto) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
        from: process.env.RESEND_EMAIL, to: destinatario, subject: asunto, html: `<h1 style="color: #710000">${asunto}</h1>
<p style="color: #710000"> Hubo un nuevo inicio de sesion en tu cuenta de <strong> Anteneh Inc. </strong> </p>`,
    });
};