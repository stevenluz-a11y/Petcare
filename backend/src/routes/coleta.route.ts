import { Router } from "express";
import { coletaController } from "../controller/coleta.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const coletaRouter = Router()

coletaRouter.get("/", alfandegaAPI, coletaController.getAll)
coletaRouter.post("/", alfandegaAPI, coletaController.create)
coletaRouter.get("/:id", alfandegaAPI, coletaController.getById)
coletaRouter.patch("/:id", alfandegaAPI, coletaController.update)
coletaRouter.delete("/:id", alfandegaAPI, coletaController.delete)
