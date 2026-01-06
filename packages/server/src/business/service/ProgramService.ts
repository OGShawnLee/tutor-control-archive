import BusinessRuleException from "@business/service/BusinessRuleException";
import ProgramDAO from "@business/dao/ProgramDAO";
import { Hook, ProgramSchema } from "shared";

export default class ProgramService {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      const Program = ProgramSchema.getValidInsertProgram(data);
      const { data: existingProgram, error } = await ProgramDAO.findOneByAcronym(Program.acronym);

      if (error) {
        throw error;
      }

      if (existingProgram) {
        throw new BusinessRuleException("Program with this acronym already exists.");
      }

      const { error: err } = await ProgramDAO.createOne(Program);

      if (err) {
        throw err;
      }
    });
  }
}
