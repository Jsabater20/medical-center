// GET /users/confirm?token=...
export const confirmarUsuario = async (req: Request, res: Response) => {
  try {
    const { token } = req.query;
    if (!token || typeof token !== "string") {
      return res.status(400).json({ error: "Token inválido" });
    }
    const user = await userRepository.findOne({ where: { confirmationToken: token } });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    user.isConfirmed = true;
  user.confirmationToken = "";
    await userRepository.save(user);
    res.status(200).json({ mensaje: "Usuario confirmado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

import type { Request, Response } from "express";
import { userRepository, credentialRepository, appointmentRepository } from "../repositories/indexRepository.js";
import { Credential } from "../entities/CredentialEntity.js";
import { sendConfirmationEmail } from "../services/emailService.js";
import crypto from "crypto";

// GET /user/:id
export const obtenerUsuarioPorId = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
    const user = await userRepository.findOne({
      where: { id },
      relations: ["appointments"]
    });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      birthdate: user.birthdate,
      nDni: user.nroDni,
      turns: (user.appointments || []).map(t => ({
        id: t.id,
        date: t.date,
        time: t.time,
        status: t.status
      }))
    });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// POST /user/register
export const crearUsuario = async (req: Request, res: Response) => {
  try {
    const { name, email, birthdate, nDni, username, password } = req.body;
    if (!name || !email || !birthdate || !nDni || !username || !password) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }
  // Validar usuario único por email y username
  const existsEmail = await userRepository.findOne({ where: { email } });
  if (existsEmail) return res.status(400).json({ error: "El email ya está registrado" });
  const existsUsername = await credentialRepository.findOne({ where: { username } });
  if (existsUsername) return res.status(400).json({ error: "El nombre de usuario ya está registrado" });
    // Crear credencial
    const cred = credentialRepository.create({ username, password });
    await credentialRepository.save(cred);
    // Generar token de confirmación
    const confirmationToken = crypto.randomBytes(32).toString("hex");
    // Crear usuario
    const user = userRepository.create({
      name,
      email,
      birthdate,
      nroDni: nDni,
      credential: cred,
      confirmationToken,
      isConfirmed: false
    });
    await userRepository.save(user);
    // Enviar email de confirmación
    try {
      await sendConfirmationEmail(user.email, confirmationToken);
    } catch (mailError) {
      console.error("Error enviando email de confirmación:", mailError);
    }
    res.status(201).json({ id: user.id, name: user.name, email: user.email, birthdate: user.birthdate, nDni: user.nroDni });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// POST /users/login
export const loginUsuario = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: "Faltan datos" });
    const cred = await credentialRepository.findOne({ where: { username, password } });
    if (!cred) return res.status(400).json({ error: "Credenciales incorrectas" });
    const user = await userRepository.findOne({ where: { credential: cred } });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.status(200).json({
      login: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        birthdate: user.birthdate,
        nDni: user.nroDni
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// GET /users (opcional, para listar todos)
export const listarUsuarios = async (req: Request, res: Response) => {
  try {
    const users = await userRepository.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
