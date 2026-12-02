import { Router } from "express";
import { consultaController } from "../controller/consulta.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const consultaRouter = Router()

consultaRouter.get("/", alfandegaAPI, consultaController.getAll)
consultaRouter.post("/", alfandegaAPI, consultaController.create)
consultaRouter.get("/:id", alfandegaAPI, consultaController.getById)
consultaRouter.patch("/:id", alfandegaAPI, consultaController.update)
consultaRouter.delete("/:id", alfandegaAPI, consultaController.delete)
