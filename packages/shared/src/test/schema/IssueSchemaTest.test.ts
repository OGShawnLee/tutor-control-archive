import IssueSchema from "@schema/IssueSchema";
import { describe, expect, test } from "bun:test";

describe("IssueSchema", () => {
  describe("getValidIssue", () => {
    const ISSUE: IssueSchema.IssueShape = {
      id_issue: 1,
      id_student: 1,
      content: "The student reports that he doesn't feel right",
      student_full_name: "Shawn Lee",
      created_at: new Date(),
    };

    test("Should return an IssueShape when given valid data", () => {
      expect(IssueSchema.getValidIssue(ISSUE)).toEqual(ISSUE);
    });

    describe("id_issue", () => {
      test("Should throw when given a null id_issue", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, id_issue: null });
        }).toThrow();
      });

      test("Should throw when given an undefined id_issue", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, id_issue: undefined });
        }).toThrow();
      });

      test("Should throw when given a non-numeric id_issue", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, id_issue: "1" });
        }).toThrow();
      });
    });

    describe("id_student", () => {
      test("Should return an IssueShape when given a numeric string", () => {
        expect(IssueSchema.getValidIssue({ ...ISSUE, id_student: "1" })).toEqual(ISSUE);
      });

      test("Should throw when given a null id_student", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, id_student: null });
        }).toThrow();
      });

      test("Should throw when given an undefined id_student", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, id_student: undefined });
        }).toThrow();
      });

      test("Should throw when given a non-numeric id_student", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, id_student: "not-a-numeric-id" });
        }).toThrow();
      });
    });

    describe("content", () => {
      test("Should throw when given an empty content", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content: "" });
        }).toThrow();
      });

      test("Should throw when given a null content", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content: null });
        }).toThrow();
      });

      test("Should throw when given an undefined content", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content: undefined });
        }).toThrow();
      });

      test("Should throw when given a content too short (MIN--)", () => {
        const content = "A".repeat(IssueSchema.MIN_CONTENT_LENGTH - 1);
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content });
        }).toThrow();
      });

      test("Should pass when given a content with the minimum length (MIN)", () => {
        const content = "A".repeat(IssueSchema.MIN_CONTENT_LENGTH);
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content });
        }).not.toThrow();
      });

      test("Should pass when given a content with the minimum length + 1 (MIN++)", () => {
        const content = "A".repeat(IssueSchema.MIN_CONTENT_LENGTH + 1);
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content });
        }).not.toThrow();
      });

      test("Should pass when given a content with the maximum length - 1 (MAX--)", () => {
        const content = "A".repeat(IssueSchema.MAX_CONTENT_LENGTH - 1);
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content });
        }).not.toThrow();
      });

      test("Should pass when given a content with the maximum length (MAX)", () => {
        const content = "A".repeat(IssueSchema.MAX_CONTENT_LENGTH);
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content });
        }).not.toThrow();
      });

      test("Should throw when given a content too large (MAX++)", () => {
        const content = "A".repeat(IssueSchema.MAX_CONTENT_LENGTH + 1);
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, content });
        }).toThrow();
      });
    });

    describe("student_full_name", () => {
      test("Should throw when given an empty student_full_name", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, student_full_name: "" });
        }).toThrow();
      });

      test("Should throw when given a null student_full_name", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, student_full_name: null });
        }).toThrow();
      });

      test("Should throw when given an undefined student_full_name", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, student_full_name: undefined });
        }).toThrow();
      });
    });

    describe("created_at", () => {
      test("Should pass when given a date", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, created_at: new Date() });
        }).not.toThrow();
      });

      test("Should throw when given a null created_at", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, created_at: null });
        }).toThrow();
      });

      test("Should throw when given an undefined created_at", () => {
        expect(() => {
          IssueSchema.getValidIssue({ ...ISSUE, created_at: undefined });
        }).toThrow();
      });
    });
  });
});
