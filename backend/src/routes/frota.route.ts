import { Router } from "express";
import { frotaController } from "../controller/frota.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const frotaRouter = Router()

frotaRouter.get("/", alfandegaAPI, frotaController.getAll)
frotaRouter.post("/", alfandegaAPI, frotaController.create)
frotaRouter.get("/:id", alfandegaAPI, frotaController.getById)
frotaRouter.patch("/:id", alfandegaAPI, frotaController.update)
frotaRouter.delete("/:id", alfandegaAPI, frotaController.delete)
