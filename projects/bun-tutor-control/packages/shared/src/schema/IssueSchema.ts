import type { InferOutput } from "valibot";
import { date, maxLength, minLength, number, object, parse, pipe, string, trim } from "valibot";
import { getForeignKeySchema } from "./Common";

export namespace IssueSchema {
  export const MIN_CONTENT_LENGTH = 16;
  export const MAX_CONTENT_LENGTH = 1024;
  export const INSERT_ISSUE_SCHEMA = object({
    id_student: getForeignKeySchema("Student ID"),
    content: pipe(
      string("Content must be a string"),
      minLength(MIN_CONTENT_LENGTH, "Content must be at least 16 characters long."),
      maxLength(MAX_CONTENT_LENGTH, "Content must be at most 1024 characters long."),
      trim()
    ),
  });
  const ISSUE_SCHEMA = object({
    ...INSERT_ISSUE_SCHEMA.entries,
    id_issue: number(),
    student_full_name: pipe(
      string("Student Full Name must be a string."),
      minLength(3, "Student Full Name must be at least 3 characters long.")
    ),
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
