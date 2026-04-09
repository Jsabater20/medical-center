import { Router } from "express";
import * as userController from "../controllers/userController.js";
const usersRouter = Router();

usersRouter.get("/", userController.listarUsuarios);
usersRouter.get("/confirm", userController.confirmarUsuario);
usersRouter.get("/:id", userController.obtenerUsuarioPorId);
usersRouter.post("/register", userController.crearUsuario);
usersRouter.post("/login", userController.loginUsuario);

export default usersRouter;
