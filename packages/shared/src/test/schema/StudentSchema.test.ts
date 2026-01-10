import StudentSchema from "@schema/StudentSchema";
import { describe, expect, test } from "bun:test";

describe("StudentSchema", () => {
  describe("getValidStudent", () => {
    const STUDENT: StudentSchema.StudentShape = {
      id_student: 1,
      id_program: 1,
      enrollment: "23014115",
      name: "Shawn",
      last_name: "Lee",
      program_acronym: "LIS",
      program_name: "Software Engineering",
      created_at: new Date(),
    };

    test("Should return an StudentShape when given valid data", () => {
      expect(StudentSchema.getValidStudent(STUDENT)).toEqual(STUDENT);
    });

    describe("id_student", () => {
      test("Should throw when given a null id_student", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, id_student: null });
        }).toThrow();
      });

      test("Should throw when given an undefined id_student", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, id_student: undefined });
        }).toThrow();
      });

      test("Should throw when given a non-numeric id_student", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, id_student: "1" });
        }).toThrow();
      });
    });

    describe("id_program", () => {
      test("Should return an StudentShape when given a numeric string", () => {
        expect(StudentSchema.getValidStudent({ ...STUDENT, id_program: "1" })).toEqual(STUDENT);
      });

      test("Should throw when given a null id_program", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, id_program: null });
        }).toThrow();
      });

      test("Should throw when given an undefined id_program", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, id_program: undefined });
        }).toThrow();
      });

      test("Should throw when given a non-numeric id_program", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, id_program: "not-a-numeric-id" });
        }).toThrow();
      });
    });

    describe("name", () => {
      test("Should throw when given an empty name", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name: "" });
        }).toThrow();
      });

      test("Should throw when given a null name", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name: null });
        }).toThrow();
      });

      test("Should throw when given an undefined name", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name: undefined });
        }).toThrow();
      });

      test("Should throw when given a name too short (MIN--)", () => {
        const name = "A".repeat(StudentSchema.MIN_NAME_LENGTH - 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name });
        }).toThrow();
      });

      test("Should pass when given a name with the minimum length (MIN)", () => {
        const name = "A".repeat(StudentSchema.MIN_NAME_LENGTH);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name });
        }).not.toThrow();
      });

      test("Should pass when given a name with the minimum length + 1 (MIN++)", () => {
        const name = "A".repeat(StudentSchema.MIN_NAME_LENGTH + 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name });
        }).not.toThrow();
      });

      test("Should pass when given a name with the maximum length - 1 (MAX--)", () => {
        const name = "A".repeat(StudentSchema.MAX_NAME_LENGTH - 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name });
        }).not.toThrow();
      });

      test("Should pass when given a name with the maximum length (MAX)", () => {
        const name = "A".repeat(StudentSchema.MAX_NAME_LENGTH);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name });
        }).not.toThrow();
      });

      test("Should throw when given a name too large (MAX++)", () => {
        const name = "A".repeat(StudentSchema.MAX_NAME_LENGTH + 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, name });
        }).toThrow();
      });
    });

    describe("last_name", () => {
      test("Should throw when given an empty last_name", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name: "" });
        }).toThrow();
      });

      test("Should throw when given a null last_name", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name: null });
        }).toThrow();
      });

      test("Should throw when given an undefined last_name", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name: undefined });
        }).toThrow();
      });

      test("Should throw when given a last_name too short (MIN--)", () => {
        const last_name = "A".repeat(StudentSchema.MIN_LAST_NAME_LENGTH - 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name });
        }).toThrow();
      });

      test("Should pass when given a last_name with the minimum length (MIN)", () => {
        const last_name = "A".repeat(StudentSchema.MIN_LAST_NAME_LENGTH);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name });
        }).not.toThrow();
      });

      test("Should pass when given a last_name with the minimum length + 1 (MIN++)", () => {
        const last_name = "A".repeat(StudentSchema.MIN_LAST_NAME_LENGTH + 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name });
        }).not.toThrow();
      });

      test("Should pass when given a last_name with the maximum length - 1 (MAX--)", () => {
        const last_name = "A".repeat(StudentSchema.MAX_LAST_NAME_LENGTH - 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name });
        }).not.toThrow();
      });

      test("Should pass when given a last_name with the maximum length (MAX)", () => {
        const last_name = "A".repeat(StudentSchema.MAX_LAST_NAME_LENGTH);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name });
        }).not.toThrow();
      });

      test("Should throw when given a last_name too large (MAX++)", () => {
        const last_name = "A".repeat(StudentSchema.MAX_LAST_NAME_LENGTH + 1);
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, last_name });
        }).toThrow();
      });
    });

    describe("created_at", () => {
      test("Should pass when given a date", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, created_at: new Date() });
        }).not.toThrow();
      });

      test("Should throw when given a null created_at", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, created_at: null });
        }).toThrow();
      });

      test("Should throw when given an undefined created_at", () => {
        expect(() => {
          StudentSchema.getValidStudent({ ...STUDENT, created_at: undefined });
        }).toThrow();
      });
    });
  });
});
