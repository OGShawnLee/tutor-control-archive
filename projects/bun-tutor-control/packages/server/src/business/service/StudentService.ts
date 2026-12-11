import BusinessRuleException from "@business/service/BusinessRuleException";
import ProgramDAO from "@business/dao/ProgramDAO";
import StudentDAO from "@business/dao/StudentDAO";
import { Hook, StudentSchema } from "shared";

export default class StudentService {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      const student = StudentSchema.getValidInsertStudent(data);
      const existingStudentResult = await StudentDAO.findOneByEnrollment(student.enrollment);

      if (existingStudentResult.error) {
        throw existingStudentResult.error;
      }

      if (existingStudentResult.data) {
        throw new BusinessRuleException(
          "Cannot create Student because a Student with this enrollment already exists."
        );
      }

      const existingProgramResult = await ProgramDAO.findOne(student.id_program);

      if (existingProgramResult.error) {
        throw existingProgramResult.error;
      }

      if (existingProgramResult.data == undefined) {
        throw new BusinessRuleException(
          "Cannot create Student because associated Program does not exist."
        );
      }

      const { error: err } = await StudentDAO.createOne(student);

      if (err) {
        throw err;
      }
    });
  }
}
