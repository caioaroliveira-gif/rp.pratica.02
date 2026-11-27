import { refrigeranteRepository } from "../repositories/refrigerante.repository.js";
import { CriarRefrigerante } from "../types/refrigerante.js";
import { Response } from "express";


class RefrigeranteService {
  async create(body: CriarRefrigerante, res: Response): Promise<Response> {
    return await refrigeranteRepository.create({ body } as never, res);
  }
  async getAll() {
    return await refrigeranteRepository.getAll()
  }
  async getById(id: string) {
    return await refrigeranteRepository.getById(id)
  }
  async update(id:string, dados: CriarRefrigerante) {
    return await refrigeranteService.update(id, dados)
  }
  async delete(id:string) {
    return await refrigeranteService.delete(id)
  }
}
export const refrigeranteService = new RefrigeranteService();
