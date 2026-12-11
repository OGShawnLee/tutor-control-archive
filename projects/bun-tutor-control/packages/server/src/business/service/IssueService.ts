import BusinessRuleException from "@business/service/BusinessRuleException";
import StudentDAO from "@business/dao/StudentDAO";
import { Hook, IssueSchema } from "shared";
import IssueDAO from "@business/dao/IssueDAO";

export default class IssueService {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      const issue = IssueSchema.getValidInsertIssue(data);
      const student = await StudentDAO.findOne(issue.id_student);

      if (student.error) {
        throw student.error;
      }

      if (student.data == undefined) {
        throw new BusinessRuleException(
          "Cannot create Issue because associated Student does not exist."
        );
      }

      const { error: err } = await IssueDAO.createOne(issue);

      if (err) {
        throw err;
      }
    });
  }
}
