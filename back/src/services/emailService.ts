import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendConfirmationEmail(to: string, token: string) {
  const confirmUrl = `http://localhost:3001/api/users/confirm?token=${token}`;
  await transporter.sendMail({
    from: 'Centro Médico <no-reply@centromedico.com>',
    to,
    subject: 'Confirma tu cuenta',
    html: `<h2>Bienvenido!</h2><p>Por favor confirma tu cuenta haciendo click <a href="${confirmUrl}">aquí</a>.</p>`
  });
}
