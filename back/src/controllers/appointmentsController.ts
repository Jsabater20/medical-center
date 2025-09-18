import type { Request, Response } from "express";
import { appointmentRepository, userRepository } from "../repositories/indexRepository.js";


export const obtenerTurnoPorId = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
    const turno = await appointmentRepository.findOne({ where: { id } });
    if (!turno) return res.status(404).json({ error: "Turno no encontrado" });
    res.status(200).json(turno);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};


export const cancelarTurno = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id || req.body.id);
    if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
    const turno = await appointmentRepository.findOne({ where: { id } });
    if (!turno) return res.status(404).json({ error: "Turno no encontrado" });
    // Validar que se puede cancelar solo si faltan más de 24hs
    const ahora = new Date();
    const fechaTurno = new Date(turno.date + 'T' + (turno.time || '00:00'));
    const diffMs = fechaTurno.getTime() - ahora.getTime();
    const diffHoras = diffMs / (1000 * 60 * 60);
    if (diffHoras < 24) {
      return res.status(400).json({ error: "Solo se puede cancelar el turno hasta 24hs antes." });
    }
    turno.status = "cancelled";
    await appointmentRepository.save(turno);
    res.status(200).json({ mensaje: "Turno cancelado", turno });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};


export const crearTurno = async (req: Request, res: Response) => {
  try {
    const { date, time, userId, especialidad } = req.body;
    if (!date || !time || !userId || !especialidad) {
      return res.status(400).json({ error: "Faltan datos obligatorios para el turno" });
    }
    const user = await userRepository.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

    const [h, m] = time.split(":").map(Number);
    const minutos = h * 60 + m;
    if (minutos < 8 * 60 || minutos > 18 * 60) {
      return res.status(400).json({ error: "El turno debe ser entre 08:00 y 18:00" });
    }
    const overlap = await appointmentRepository.findOne({ where: { user: { id: userId }, date, time, status: "active" } });
    if (overlap) return res.status(400).json({ error: "Ya existe un turno para este usuario en ese horario" });

    // Si la fecha es sábado, crear el turno como cancelado automáticamente
    const fechaObj = new Date(date);
    let status = "active";
    if (fechaObj.getDay() === 6) {
      status = "cancelled";
    }
    const turno = appointmentRepository.create({ date, time, user, status, especialidad });
    await appointmentRepository.save(turno);
    res.status(201).json(turno);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};


export const listarTurnos = async (req: Request, res: Response) => {
  try {
    const turnos = await appointmentRepository.find({ relations: ["user"] });
    if (!turnos.length) return res.status(404).json({ error: "No se encontraron turnos" });
    res.status(200).json(turnos);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
