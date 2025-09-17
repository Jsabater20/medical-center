import type { Request, Response, NextFunction } from "express";
import { userRepository } from "../repositories/indexRepository.js";

export const validateUserMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // El id puede venir en params o en body según la ruta
    const id = Number(req.params.id || req.body.userId || req.body.id);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ error: "ID de usuario inválido" });
    }
    const user = await userRepository.findOne({ where: { id } });
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    (req as any).user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: "Error validando usuario" });
  }
};
