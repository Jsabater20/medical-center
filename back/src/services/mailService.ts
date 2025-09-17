import nodemailer from "nodemailer";

export async function sendConfirmationEmail(to: string, nombre: string) {
  // Configura el transporter con tus credenciales SMTP
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // Contenido del mail
  const mailOptions = {
    from: 'Centro Médico <no-reply@centromedico.com>',
    to,
    subject: 'Confirma tu registro',
    html: `<h2>¡Hola ${nombre}!</h2>
      <p>Gracias por registrarte en el Centro Médico Brigadier Estanislao López.</p>
      <p>Por favor, confirma tu registro haciendo clic en el siguiente enlace:</p>
      <a href="https://tusitio.com/confirmar?email=${encodeURIComponent(to)}">Confirmar registro</a>`
  };

  // Envía el mail
  await transporter.sendMail(mailOptions);
}
