// Script de prueba para enviar un mail usando la config de .env
import nodemailer from 'nodemailer';
import 'dotenv/config';

async function sendTestMail() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: 'Centro Médico <cmbrigadierlopez@gmail.com>',
      to: process.env.SMTP_USER, // te envía el mail a tu propio correo
      subject: 'Prueba de envío SMTP',
      text: 'Este es un mail de prueba para verificar la configuración SMTP.',
    });
    console.log('Mail enviado:', info.messageId);
  } catch (err) {
    console.error('Error enviando mail:', err);
  }
}

sendTestMail();
