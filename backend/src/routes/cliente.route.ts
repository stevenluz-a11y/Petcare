import { Router } from "express";
import { clienteController } from "../controller/cliente.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const clienteRouter = Router()

clienteRouter.get("/", alfandegaAPI, clienteController.getAll)
clienteRouter.post("/", alfandegaAPI, clienteController.create)
clienteRouter.get("/:id", alfandegaAPI, clienteController.getById)
clienteRouter.patch("/:id", alfandegaAPI, clienteController.update)
clienteRouter.delete("/:id", alfandegaAPI, clienteController.delete)
