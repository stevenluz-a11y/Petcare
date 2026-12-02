import { Router } from "express";
import { aumigoController } from "../controller/aumigo.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const aumigoRouter = Router()

aumigoRouter.get("/", alfandegaAPI, aumigoController.getAll)
aumigoRouter.post("/", alfandegaAPI, aumigoController.create)
aumigoRouter.get("/:id", alfandegaAPI, aumigoController.getById)
aumigoRouter.patch("/:id", alfandegaAPI, aumigoController.update)
aumigoRouter.delete("/:id", alfandegaAPI, aumigoController.delete)
