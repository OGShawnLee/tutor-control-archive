import StudentDAO from "@business/dao/StudentDAO";
import StudentService from "@business/service/StudentService";
import ErrorHandler from "@controller/ErrorHandler";

export default class StudentController {
  public static async createOne(data: unknown) {
    const { error } = await StudentService.createOne(data);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 201 });
  }

  public static async getAll() {
    const { data: studentList, error } = await StudentDAO.getAll();

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(studentList), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOneByEnrollment(enrollment: string) {
    const { data: student, error } = await StudentDAO.getOneByEnrollment(enrollment);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(JSON.stringify(student), {
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOneByEnrollment(id: string) {
    const { error } = await StudentDAO.deleteOneByEnrollment(id);

    if (error) {
      return ErrorHandler.getErrorResponse(error);
    }

    return new Response(null, { status: 204 });
  }
}
