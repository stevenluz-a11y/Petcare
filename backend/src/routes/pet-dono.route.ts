import { Router } from "express";
import { petDonoController } from "../controller/pet-dono.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const petDonoRouter = Router()

petDonoRouter.get("/", alfandegaAPI, petDonoController.getAll)
petDonoRouter.post("/", alfandegaAPI, petDonoController.create)
petDonoRouter.get("/:id", alfandegaAPI, petDonoController.getById)
petDonoRouter.patch("/:id", alfandegaAPI, petDonoController.update)
petDonoRouter.delete("/:id", alfandegaAPI, petDonoController.delete)
