import { Router } from "express";
import { funcionarioController } from "../controller/funcionario.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const funcionarioRouter = Router()

funcionarioRouter.get("/", alfandegaAPI, funcionarioController.getAll)
funcionarioRouter.post("/", alfandegaAPI, funcionarioController.create)
funcionarioRouter.get("/:id", alfandegaAPI, funcionarioController.getById)
funcionarioRouter.patch("/:id", alfandegaAPI, funcionarioController.update)
funcionarioRouter.delete("/:id", alfandegaAPI, funcionarioController.delete)
