import {Resend} from 'resend';

export async function enviarCorreoInicioSesion(destinatario, asunto) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
        from: process.env.RESEND_EMAIL, to: destinatario, subject: asunto, html: `
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Nuevo inicio de sesión</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f4ef;color:#182820;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f4ef;">
        <tr>
            <td align="center" style="padding:32px 16px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border:1px solid #d5dfd6;border-radius:16px;">
                    <tr>
                        <td style="padding:24px 24px 28px;background-color:#14251e;border-top:4px solid #f0cc86;border-radius:15px 15px 0 0;">
                            <p style="margin:0 0 16px;color:#f0cc86;font-size:14px;font-weight:bold;">Anteneh Inc.</p>
                            <h1 style="margin:0;color:#ffffff;font-family:Georgia,serif;font-size:30px;font-weight:normal;line-height:1.2;">Nuevo inicio de sesión</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:24px;">
                            <p style="margin:0 0 20px;font-size:16px;line-height:1.6;">Hemos detectado un nuevo inicio de sesión en tu cuenta. Si has sido tú, puedes ignorar este aviso.</p>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="padding:16px;background-color:#fff6e3;border-left:4px solid #b87b24;border-radius:0 8px 8px 0;color:#38250d;">
                                        <h2 style="margin:0 0 6px;font-size:16px;line-height:1.4;">¿No reconoces este acceso?</h2>
                                        <p style="margin:0;font-size:15px;line-height:1.5;">Cambia tu contraseña cuanto antes. Si necesitas ayuda para recuperar el acceso, contacta con soporte.</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`,
    });
};
