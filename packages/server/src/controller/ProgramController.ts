import BusinessRuleException from "@business/service/BusinessRuleException";
import ProgramDAO from "@business/dao/ProgramDAO";
import ProgramService from "@business/service/ProgramService";
3;
export default class ProgramController {
  public static async createOne(data: unknown) {
    const { error } = await ProgramService.createOne(data);

    if (error) {
      if (error instanceof BusinessRuleException) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      if ((error.name = "ValiError")) {
        return new Response(JSON.stringify({ error: error.message }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(null, { status: 201 });
  }

  public static async getAll() {
    const { data: programList } = await ProgramDAO.getAll();

    if (programList) {
      return new Response(JSON.stringify(programList), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOne(id: string) {
    const { data: program } = await ProgramDAO.getOne(id);

    if (program) {
      return new Response(JSON.stringify(program), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOne(id: string) {
    const { error } = await ProgramDAO.deleteOne(id);

    if (error) {
      return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(null, { status: 204 });
  }
}
