import mySQL from "@db";
import { Hook, IssueSchema } from "shared";

export default class IssueDAO {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      return await mySQL`INSERT INTO Issue ${mySQL(IssueSchema.getValidInsertIssue(data))}`;
    });
  }

  public static async getAll() {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM CompleteIssueView`;
      return result.map(IssueSchema.getValidIssue) as IssueSchema.IssueShape[];
    });
  }

  public static async getOne(id: string) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM CompleteIssueView WHERE id_issue = ${id}`;
      return IssueSchema.getValidIssue(result[0]) as IssueSchema.IssueShape;
    });
  }

  public static async deleteOne(id: string) {
    return Hook.useAwait(async () => {
      return await mySQL`DELETE FROM Issue WHERE id_issue = ${id}`;
    });
  }
}
