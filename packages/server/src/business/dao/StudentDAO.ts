import mySQL from "@db";
import { Hook, StudentSchema } from "shared";

export default class StudentDAO {
  public static async getAll() {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Student`;
      return result.map(
        StudentSchema.getValidStudent
      ) as StudentSchema.StudentShape[];
    });
  }
}
