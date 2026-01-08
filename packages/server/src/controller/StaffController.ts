import BusinessRuleException from "@business/service/BusinessRuleException";
import StaffDAO from "@business/dao/StaffDAO";
import StaffService from "@business/service/StaffService";

export default class StaffController {
  public static async createOne(data: unknown) {
    const { error } = await StaffService.createOne(data);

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
    const { data: staffList } = await StaffDAO.getAll();

    if (staffList) {
      return new Response(JSON.stringify(staffList), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async getOne(id: string) {
    const { data: staff } = await StaffDAO.getOne(id);

    if (staff) {
      return new Response(JSON.stringify(staff), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static async deleteOne(id: string) {
    const { error } = await StaffDAO.deleteOne(id);

    if (error) {
      return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(null, { status: 204 });
  }
}
