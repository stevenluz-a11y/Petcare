import { Router } from "express";
import { servicoController } from "../controller/servico.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const servicoRouter = Router()

servicoRouter.get("/", alfandegaAPI, servicoController.getAll)
servicoRouter.post("/", alfandegaAPI, servicoController.create)
servicoRouter.get("/:id", alfandegaAPI, servicoController.getById)
servicoRouter.patch("/:id", alfandegaAPI, servicoController.update)
servicoRouter.delete("/:id", alfandegaAPI, servicoController.delete)
