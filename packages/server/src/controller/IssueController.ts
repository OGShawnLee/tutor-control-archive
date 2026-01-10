import IssueDAO from "@business/dao/IssueDAO";
import IssueService from "@business/service/IssueService";
import ErrorHandler from "@controller/ErrorHandler";

export default class IssueController {
  public static async createOne(data: unknown) {
    const { error } = await IssueService.createOne(data);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 201 });
  }

  public static async getAll() {
    const { data: issueList, error } = await IssueDAO.getAll();

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(issueList), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOne(id: string) {
    const { data: issue, error } = await IssueDAO.getOne(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(issue), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOne(id: string) {
    const { error } = await IssueDAO.deleteOne(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 204 });
  }
}
