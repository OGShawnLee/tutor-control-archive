import type { InferOutput } from "valibot";
import { date, maxLength, minLength, number, object, parse, pipe, string, trim } from "valibot";
import { getForeignKeySchema } from "./Common";

export namespace IssueSchema {
  export const INSERT_ISSUE_SCHEMA = object({
    id_student: getForeignKeySchema("Student ID"),
    content: pipe(
      string("Content must be a string"),
      minLength(16, "Content must be at least 8 characters long."),
      maxLength(1024, "Content must be at most 1024 characters long."),
      trim()
    ),
  });
  const ISSUE_SCHEMA = object({
    ...INSERT_ISSUE_SCHEMA.entries,
    id_issue: number(),
    student_full_name: pipe(string("Student Full Name must be a string.")),
    created_at: date(),
  });

  export type InsertIssueShape = InferOutput<typeof INSERT_ISSUE_SCHEMA>;
  export type IssueShape = InferOutput<typeof ISSUE_SCHEMA>;

  export function getValidIssue(data: unknown) {
    return parse(ISSUE_SCHEMA, data);
  }

  export function getValidInsertIssue(data: unknown) {
    return parse(INSERT_ISSUE_SCHEMA, data);
  }
}

export default IssueSchema;
