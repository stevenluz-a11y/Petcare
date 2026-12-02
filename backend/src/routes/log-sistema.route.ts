import { Router } from "express";
import { logSistemaController } from "../controller/log-sistema.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const logSistemaRouter = Router()

logSistemaRouter.get("/", alfandegaAPI, logSistemaController.getAll)
logSistemaRouter.post("/", alfandegaAPI, logSistemaController.create)
logSistemaRouter.get("/:id", alfandegaAPI, logSistemaController.getById)
logSistemaRouter.patch("/:id", alfandegaAPI, logSistemaController.update)
logSistemaRouter.delete("/:id", alfandegaAPI, logSistemaController.delete)
