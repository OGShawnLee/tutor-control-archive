import ProgramDAO from "@business/dao/ProgramDAO";
import ProgramService from "@business/service/ProgramService";
import ErrorHandler from "@controller/ErrorHandler";

export default class ProgramController {
  public static async createOne(data: unknown) {
    const { error } = await ProgramService.createOne(data);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 201 });
  }

  public static async getAll() {
    const { data: programList, error } = await ProgramDAO.getAll();

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(programList), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOne(id: string) {
    const { data: program, error } = await ProgramDAO.getOne(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(program), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOne(id: string) {
    const { error } = await ProgramDAO.deleteOne(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 204 });
  }
}
