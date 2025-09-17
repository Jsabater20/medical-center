import type { Request, Response } from "express";
const { Router } = require("express");

const indexRouter = Router();

indexRouter.get("/", (req: Request, res: Response) => {
  res.send("Bienvenido a la API de la Clínica");
});

module.exports = indexRouter;
