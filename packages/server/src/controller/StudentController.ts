import BusinessRuleException from "@business/service/BusinessRuleException";
import StudentDAO from "@business/dao/StudentDAO";
import StudentService from "@business/service/StudentService";

export default class StudentController {
  public static async createOne(data: unknown) {
    const { error } = await StudentService.createOne(data);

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
    const { data: studentList } = await StudentDAO.getAll();

    if (studentList) {
      return new Response(JSON.stringify(studentList), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOneByEnrollment(enrollment: string) {
    const { data: student } = await StudentDAO.getOneByEnrollment(enrollment);

    if (student) {
      return new Response(JSON.stringify(student), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOneByEnrollment(id: string) {
    const { error } = await StudentDAO.deleteOneByEnrollment(id);

    if (error) {
      return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(null, { status: 204 });
  }
}
