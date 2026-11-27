import { knex } from "../database/knex.js";
import { CriarRefrigerante } from "../types/refrigerante.js";

class RefrigearnteController {
  async create(body: CriarRefrigerante) {
    const refrigerante = await knex("refrigerantes")
      .insert(body)
      .returning("*");
    return refrigerante;
  }

  async getAll() {
    const refrigerantes = await knex("refrigerantes").select("*");
    return refrigerantes;
  }

  async getById(id: string) {
    const [refrigeranteId] = await knex("refrigerantes")
      .select("*")
      .where({ id })
      .returning("*");
    return refrigeranteId;
  }

  async update(id: string, body: CriarRefrigerante) {
    const [refrigeranteAtt] = await knex("refrigerantes")
      .where({ id })
      .update(body)
      .returning("*");
    return refrigeranteAtt;
  }
  async delete(id: string) {
    const [refrigeranteExcluido] = await knex("refrigerantes")
      .where({ id })
      .delete()
      .returning("*");
    return refrigeranteExcluido;
  }
}

export const refrigeranteController = new RefrigearnteController();
