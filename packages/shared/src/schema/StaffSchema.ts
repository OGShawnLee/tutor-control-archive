import * as v from "valibot";
import ProgramSchema from "./ProgramSchema";

export namespace StaffSchema {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const INSERT_STAFF_SCHEMA = v.object({
    email: v.pipe(
      v.string("Email must be a string"),
      v.minLength(5, "Email must be at least 5 characters long."),
      v.maxLength(128, "Email must be at most 128 characters long."),
      v.regex(EMAIL_REGEX, "Email must be a valid email address."),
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
  });
  const STAFF_SCHEMA = v.object({
    ...INSERT_STAFF_SCHEMA.entries,
    id_staff: v.number(),
  });

  export type InsertStaffShape = v.InferOutput<typeof INSERT_STAFF_SCHEMA>;
  export type StaffShape = v.InferOutput<typeof STAFF_SCHEMA>;

  export function getValidStaff(data: unknown) {
    return v.parse(STAFF_SCHEMA, data);
  }

  export function getValidInsertStaff(data: unknown) {
    return v.parse(INSERT_STAFF_SCHEMA, data);
  }
}

export default StaffSchema;
