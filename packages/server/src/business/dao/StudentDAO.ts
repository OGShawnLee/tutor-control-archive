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

  public static async getOneByEnrollment(enrollment: string) {
    return Hook.useAwait(async () => {
      const result =
        await mySQL`SELECT * FROM Student WHERE enrollment = ${enrollment}`;
      return StudentSchema.getValidStudent(
        result[0]
      ) as StudentSchema.StudentShape;
    });
  }
}
