import { Router } from "express";
import { animalController } from "../controller/animal.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const animalRouter = Router()

animalRouter.get("/", alfandegaAPI, animalController.getAll)
animalRouter.post("/", alfandegaAPI, animalController.create)
animalRouter.get("/:id", alfandegaAPI, animalController.getById)
animalRouter.patch("/:id", alfandegaAPI, animalController.update)
animalRouter.delete("/:id", alfandegaAPI, animalController.delete)
