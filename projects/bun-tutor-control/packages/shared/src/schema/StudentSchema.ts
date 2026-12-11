import * as v from "valibot";
import ProgramSchema from "./ProgramSchema";
import { getForeignKeySchema } from "./Common";

export namespace StudentSchema {
  const ENROLLMENT_REGEX = /^[0-9]{8}$/;
  export const ENROLLMENT_LENGTH = 8;
  export const MIN_NAME_LENGTH = 3;
  export const MAX_NAME_LENGTH = 64;
  export const MIN_LAST_NAME_LENGTH = 3;
  export const MAX_LAST_NAME_LENGTH = 64;
  const INSERT_STUDENT_SCHEMA = v.object({
    enrollment: v.pipe(
      v.string("Enrollment must be a string"),
      v.length(8, "Enrollment must be exactly 8 characters long."),
      v.regex(ENROLLMENT_REGEX, "Enrollment must consist of 8 digits."),
      v.trim()
    ),
    name: v.pipe(
      v.string("Name must be a string"),
      v.minLength(3, "Name must be at least 3 characters long."),
      v.maxLength(64, "Name must be at most 64 characters long."),
      v.trim()
    ),
    last_name: v.pipe(
      v.string("Last name must be a string"),
      v.minLength(3, "Last name must be at least 3 characters long."),
      v.maxLength(64, "Last name must be at most 64 characters long."),
      v.trim()
    ),
    id_program: getForeignKeySchema("Student ID"),
  });
  const STUDENT_SCHEMA = v.object({
    ...INSERT_STUDENT_SCHEMA.entries,
    id_student: v.number(),
    program_name: ProgramSchema.INSERT_PROGRAM_SCHEMA.entries.name,
    program_acronym: ProgramSchema.INSERT_PROGRAM_SCHEMA.entries.acronym,
    created_at: v.date(),
  });

  export type InsertStudentShape = v.InferOutput<typeof INSERT_STUDENT_SCHEMA>;
  export type StudentShape = v.InferOutput<typeof STUDENT_SCHEMA>;

  export function getValidStudent(data: unknown) {
    return v.parse(STUDENT_SCHEMA, data);
  }

  export function getValidInsertStudent(data: unknown) {
    return v.parse(INSERT_STUDENT_SCHEMA, data);
  }
}

export default StudentSchema;
