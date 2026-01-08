import ProgramSchema from "@schema/ProgramSchema";
import { describe, expect, test } from "bun:test";

describe("ProgramSchema", () => {
  describe("getValidProgram", () => {
    const PROGRAM: ProgramSchema.ProgramShape = {
      id_program: 1,
      acronym: "LIST",
      name: "Software Engineering",
      created_at: new Date(),
    };

    test("Should return a ProgramShape when given valid data", () => {
      expect(ProgramSchema.getValidProgram(PROGRAM)).toEqual(PROGRAM);
    });

    describe("id_program", () => {
      test("Should throw when given a null id_program", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, id_program: null });
        }).toThrow();
      });

      test("Should throw when given an undefined id_program", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, id_program: undefined });
        }).toThrow();
      });

      test("Should throw when given a non-numeric id_program", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, id_program: "1" });
        }).toThrow();
      });
    });

    describe("acronym", () => {
      test("Should throw when given an empty acronym", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, acronym: "" });
        }).toThrow();
      });

      test("Should throw when given a null acronym", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, acronym: null });
        }).toThrow();
      });

      test("Should throw when given an undefined acronym", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, acronym: undefined });
        }).toThrow();
      });
    });

    describe("name", () => {
      test("Should throw when given an empty name", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, name: "" });
        }).toThrow();
      });

      test("Should throw when given a null name", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, name: null });
        }).toThrow();
      });

      test("Should throw when given an undefined name", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, name: undefined });
        }).toThrow();
      });
    });

    describe("created_at", () => {
      test("Should throw when given an invalid date", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, created_at: "not-a-date" });
        }).toThrow();
      });

      test("Should throw when given a null created_at", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, created_at: null });
        }).toThrow();
      });

      test("Should throw when given an undefined created_at", () => {
        expect(() => {
          ProgramSchema.getValidProgram({ ...PROGRAM, created_at: undefined });
        }).toThrow();
      });
    });
  });

  describe("getValidInsertProgram", () => {
    const INSERT_PROGRAM: ProgramSchema.InsertProgramShape = {
      acronym: "LIS",
      name: "Software Engineering",
    };

    test("Should return an InsertProgramShape when given valid data", () => {
      expect(ProgramSchema.getValidInsertProgram(INSERT_PROGRAM)).toEqual(INSERT_PROGRAM);
    });

    describe("acronym", () => {
      test("Should throw when given an empty acronym", () => {
        expect(() => {
          ProgramSchema.getValidInsertProgram({ ...INSERT_PROGRAM, acronym: "" });
        }).toThrow();
      });

      test("Should throw when given a null acronym", () => {
        expect(() => {
          ProgramSchema.getValidInsertProgram({ ...INSERT_PROGRAM, acronym: null });
        }).toThrow();
      });

      test("Should throw when given an undefined acronym", () => {
        expect(() => {
          ProgramSchema.getValidInsertProgram({ ...INSERT_PROGRAM, acronym: undefined });
        }).toThrow();
      });
    });

    describe("name", () => {
      test("Should throw when given an empty name", () => {
        expect(() => {
          ProgramSchema.getValidInsertProgram({ ...INSERT_PROGRAM, name: "" });
        }).toThrow();
      });

      test("Should throw when given a null name", () => {
        expect(() => {
          ProgramSchema.getValidInsertProgram({ ...INSERT_PROGRAM, name: null });
        }).toThrow();
      });

      test("Should throw when given an undefined name", () => {
        expect(() => {
          ProgramSchema.getValidInsertProgram({ ...INSERT_PROGRAM, name: undefined });
        }).toThrow();
      });
    });
  });
});
