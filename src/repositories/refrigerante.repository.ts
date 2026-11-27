import { type Request, type Response } from "express";
import { CriarRefrigerante } from "../types/refrigerante.js";
import { refrigeranteService } from "../service/refrigerante.service.js";

class RefrigeranteRepository {
  async create(req: Request<CriarRefrigerante>, res: Response) {
    try {
      const refrigerante = await refrigeranteService.create(req.body, res);
      return res.json({ refrigerante });
    } catch (error) {
      return res.json({ message: "Erro interno no servidor" });
    }
  }
  async getAll() {
    const refrigerantes = await refrigeranteService.getAll();
    return refrigerantes;
  }
  async getById(id: string) {
    const refrigerante = await refrigeranteService.getById(id);
    return refrigerante;
  }
  async update(id: string, dados: CriarRefrigerante) {
    try {
      const refrigerante = await refrigeranteService.update(id, dados);
      return refrigerante;
    } catch (error) {
      return console.error(error, "Erro interno no servidor");
    }
  }
  async delete(id: string) {
    const refrigerante = await refrigeranteService.delete(id);
    return refrigerante;
  }
}

export const refrigeranteRepository = new RefrigeranteRepository();
