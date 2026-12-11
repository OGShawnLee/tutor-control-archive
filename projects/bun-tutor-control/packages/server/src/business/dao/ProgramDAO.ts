import mySQL from "@db";
import { Hook, ProgramSchema } from "shared";

export default class ProgramDAO {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      return await mySQL`INSERT INTO Program ${mySQL(ProgramSchema.getValidInsertProgram(data))}`;
    });
  }

  public static async findOne(id: number) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Program WHERE id_program = ${id}`;

      if (result.length === 0) {
        return undefined;
      }

      return ProgramSchema.getValidProgram(result[0]) as ProgramSchema.ProgramShape;
    });
  }

  public static async findOneByAcronym(acronym: string) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Program WHERE acronym = ${acronym.toUpperCase()}`;

      if (result.length === 0) {
        return undefined;
      }

      return ProgramSchema.getValidProgram(result[0]) as ProgramSchema.ProgramShape;
    });
  }

  public static async getAll() {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Program`;
      return result.map(ProgramSchema.getValidProgram) as ProgramSchema.ProgramShape[];
    });
  }

  public static async getOne(id: string) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Program WHERE id_program = ${id}`;
      return ProgramSchema.getValidProgram(result[0]) as ProgramSchema.ProgramShape;
    });
  }

  public static async deleteOne(id: string) {
    return Hook.useAwait(async () => {
      return await mySQL`DELETE FROM Program WHERE id_program = ${id}`;
    });
  }
}
