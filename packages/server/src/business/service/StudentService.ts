import BusinessRuleException from "@business/service/BusinessRuleException";
import StudentDAO from "@business/dao/StudentDAO";
import { Hook, StudentSchema } from "shared";

export default class StudentService {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      const student = StudentSchema.getValidInsertStudent(data);
      const { data: existingStudent, error } =
        await StudentDAO.findOneByEnrollment(student.enrollment);

      if (error) {
        throw error;
      }

      if (existingStudent) {
        throw new BusinessRuleException(
          "Student with this enrollment already exists."
        );
      }

      const { error: err } = await StudentDAO.createOne(student);

      if (err) {
        throw err;
      }
    });
  }
}
