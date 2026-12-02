import { Router } from "express";
import { registroPontoController } from "../controller/registro-ponto.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const registroPontoRouter = Router()

registroPontoRouter.get("/", alfandegaAPI, registroPontoController.getAll)
registroPontoRouter.post("/", alfandegaAPI, registroPontoController.create)
registroPontoRouter.get("/:id", alfandegaAPI, registroPontoController.getById)
registroPontoRouter.patch("/:id", alfandegaAPI, registroPontoController.update)
registroPontoRouter.delete("/:id", alfandegaAPI, registroPontoController.delete)
