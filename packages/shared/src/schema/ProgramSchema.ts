import type { InferOutput } from "valibot";
import {
  date,
  maxLength,
  minLength,
  number,
  object,
  parse,
  pipe,
  string,
  toUpperCase,
  trim,
} from "valibot";

export namespace ProgramSchema {
  export const MIN_ACRONYM_LENGTH = 2;
  export const MAX_ACRONYM_LENGTH = 8;
  export const MIN_NAME_LENGTH = 8;
  export const MAX_NAME_LENGTH = 128;
  export const INSERT_PROGRAM_SCHEMA = object({
    acronym: pipe(
      string("Acronym must be a string"),
      minLength(MIN_ACRONYM_LENGTH, "Acronym must be at least 2 characters long."),
      maxLength(MAX_ACRONYM_LENGTH, "Acronym must be at most 8 characters long."),
      toUpperCase(),
      trim()
    ),
    name: pipe(
      string("Name must be a string"),
      minLength(MIN_NAME_LENGTH, "Name must be at least 8 characters long."),
      maxLength(MAX_NAME_LENGTH, "Name must be at most 128 characters long."),
      trim()
    ),
  });
  const PROGRAM_SCHEMA = object({
    ...INSERT_PROGRAM_SCHEMA.entries,
    id_program: number(),
    created_at: date(),
  });

  export type InsertProgramShape = InferOutput<typeof INSERT_PROGRAM_SCHEMA>;
  export type ProgramShape = InferOutput<typeof PROGRAM_SCHEMA>;

  export function getValidProgram(data: unknown) {
    return parse(PROGRAM_SCHEMA, data);
  }

  export function getValidInsertProgram(data: unknown) {
    return parse(INSERT_PROGRAM_SCHEMA, data);
  }
}

export default ProgramSchema;
