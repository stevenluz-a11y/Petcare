import { Router } from "express";
import { parceiroController } from "../controller/parceiro.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const parceiroRouter = Router()

parceiroRouter.get("/", alfandegaAPI, parceiroController.getAll)
parceiroRouter.post("/", alfandegaAPI, parceiroController.create)
parceiroRouter.get("/:id", alfandegaAPI, parceiroController.getById)
parceiroRouter.patch("/:id", alfandegaAPI, parceiroController.update)
parceiroRouter.delete("/:id", alfandegaAPI, parceiroController.delete)
