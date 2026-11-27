import {Router} from "express";
import { refrigeranteRepository } from "../repositories/refrigerante.repository.js";

export const RefrigeranteRouter = Router();

RefrigeranteRouter.post("/", refrigeranteRepository.create)
RefrigeranteRouter.get("/", refrigeranteRepository.getAll)
RefrigeranteRouter.get("/:id", refrigeranteRepository.getById)
RefrigeranteRouter.patch("/:id", refrigeranteRepository.update)
RefrigeranteRouter.delete("/:id", refrigeranteRepository.delete)
