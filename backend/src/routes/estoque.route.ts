import { Router } from "express";
import { estoqueController } from "../controller/estoque.controller.js";
import { alfandegaAPI } from "../middleware/auth.js";

export const estoqueRouter = Router()

estoqueRouter.get("/", alfandegaAPI, estoqueController.getAll)
estoqueRouter.post("/", alfandegaAPI, estoqueController.create)
estoqueRouter.get("/:id", alfandegaAPI, estoqueController.getById)
estoqueRouter.patch("/:id", alfandegaAPI, estoqueController.update)
estoqueRouter.delete("/:id", alfandegaAPI, estoqueController.delete)
