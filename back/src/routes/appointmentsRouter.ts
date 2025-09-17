import { Router } from "express";
import { crearTurno, listarTurnos, cancelarTurno, obtenerTurnoPorId } from "../controllers/appointmentsController.js";
const appointmentsRouter = Router();

appointmentsRouter.get("/", listarTurnos);
appointmentsRouter.get("/detail/:id", obtenerTurnoPorId);
appointmentsRouter.post("/schedule", crearTurno);
appointmentsRouter.put("/cancel", cancelarTurno);

export default appointmentsRouter;