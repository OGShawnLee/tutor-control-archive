import StaffDAO from "@business/dao/StaffDAO";
import StaffService from "@business/service/StaffService";
import ErrorHandler from "@controller/ErrorHandler";

export default class StaffController {
  public static async createOne(data: unknown) {
    const { error } = await StaffService.createOne(data);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 201 });
  }

  public static async getAll() {
    const { data: staffList, error } = await StaffDAO.getAll();

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(staffList), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOne(id: string) {
    const { data: staff, error } = await StaffDAO.getOne(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(staff), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOne(id: string) {
    const { error } = await StaffDAO.deleteOne(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 204 });
  }
}
