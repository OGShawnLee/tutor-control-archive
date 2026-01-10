import mySQL from "@db";
import { Hook, StudentSchema } from "shared";

export default class StudentDAO {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      return await mySQL`INSERT INTO Student ${mySQL(StudentSchema.getValidInsertStudent(data))}`;
    });
  }

  public static async findOne(id: number) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM CompleteStudentView WHERE id_student = ${id}`;

      if (result.length === 0) {
        return undefined;
      }

      return StudentSchema.getValidStudent(result[0]) as StudentSchema.StudentShape;
    });
  }

  public static async findOneByEnrollment(enrollment: string) {
    return Hook.useAwait(async () => {
      const result =
        await mySQL`SELECT * FROM CompleteStudentView WHERE enrollment = ${enrollment}`;

      if (result.length === 0) {
        return undefined;
      }

      return StudentSchema.getValidStudent(result[0]) as StudentSchema.StudentShape;
    });
  }

  public static async getAll() {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM CompleteStudentView`;
      return result.map(StudentSchema.getValidStudent) as StudentSchema.StudentShape[];
    });
  }

  public static async getOneByEnrollment(enrollment: string) {
    return Hook.useAwait(async () => {
      const result =
        await mySQL`SELECT * FROM CompleteStudentView WHERE enrollment = ${enrollment}`;
      return StudentSchema.getValidStudent(result[0]) as StudentSchema.StudentShape;
    });
  }

  public static async deleteOneByEnrollment(enrollment: string) {
    return Hook.useAwait(async () => {
      return await mySQL`DELETE FROM Student WHERE enrollment = ${enrollment}`;
    });
  }
}
