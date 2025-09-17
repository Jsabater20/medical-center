import type { Request, Response, NextFunction } from "express";
import { credentialRepository } from "../repositories/indexRepository.js";

export const validateCredentialMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Faltan credenciales (username y password)" });
    }
    // Si es login, validar que existan
    const cred = await credentialRepository.findOne({ where: { username, password } });
    if (!cred) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }
    // Adjuntar credencial al request para uso posterior
    (req as any).credential = cred;
    next();
  } catch (error) {
    res.status(500).json({ error: "Error validando credenciales" });
  }
};
