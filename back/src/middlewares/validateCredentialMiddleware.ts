import type { Request, Response, NextFunction } from "express";
import { credentialRepository } from "../repositories/indexRepository.js";
import bcrypt from "bcrypt";

export const validateCredentialMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Faltan credenciales (username y password)" });
    }
    const cred = await credentialRepository.findOne({ where: { username } });
    if (!cred) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }
    const passwordMatch = await bcrypt.compare(password, cred.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }
    (req as any).credential = cred;
    next();
  } catch (error) {
    res.status(500).json({ error: "Error validando credenciales" });
  }
};
