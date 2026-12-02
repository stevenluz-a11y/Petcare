import { Router } from "express";
import { cargoFuncController } from "../controller/cargo-func.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const cargoFuncRouter = Router()

cargoFuncRouter.get("/", alfandegaAPI, cargoFuncController.getAll)
cargoFuncRouter.post("/", alfandegaAPI, cargoFuncController.create)
cargoFuncRouter.get("/:id", alfandegaAPI, cargoFuncController.getById)
cargoFuncRouter.patch("/:id", alfandegaAPI, cargoFuncController.update)
cargoFuncRouter.delete("/:id", alfandegaAPI, cargoFuncController.delete)
