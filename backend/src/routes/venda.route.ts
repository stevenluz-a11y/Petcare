import { Router } from "express";
import { vendaController } from "../controller/venda.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const vendaRouter = Router()

vendaRouter.get("/", alfandegaAPI, vendaController.getAll)
vendaRouter.post("/", alfandegaAPI, vendaController.create)
vendaRouter.get("/:id", alfandegaAPI, vendaController.getById)
vendaRouter.patch("/:id", alfandegaAPI, vendaController.update)
vendaRouter.delete("/:id", alfandegaAPI, vendaController.delete)
