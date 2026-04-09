import express from "express";
import cors from "cors";
import morgan from "morgan";
import usersRouter from "../routes/usersRouter.js";
import appointmentsRouter from "../routes/appointmentsRouter.js";
import { professionals } from "../data/professionals.js";
import type { Request, Response } from "express";

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/appointments", appointmentsRouter);

app.get("/api/professionals", (req: Request, res: Response) => {
  res.json(professionals);
});

app.get("/", (req: Request, res: Response) => {
  res.send("API Clínica funcionando");
});

export default app;
