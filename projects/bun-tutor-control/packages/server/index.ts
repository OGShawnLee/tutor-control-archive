import IssueController from "@controller/IssueController";
import ProgramController from "@controller/ProgramController";
import StaffController from "@controller/StaffController";
import StudentController from "@controller/StudentController";

const PORT = 3000;

Bun.serve({
  port: PORT,
  routes: {
    "/": () => new Response("Hello, Daima!"),
    "/issue": {
      GET: IssueController.getAll,
      POST: async (request) => {
        const object = Object.fromEntries((await request.formData()).entries());
        return IssueController.createOne(object);
      },
    },
    "/issue/:id": {
      GET: async (request) => {
        return IssueController.getOne(request.params.id);
      },
      DELETE: async (request) => {
        return IssueController.deleteOne(request.params.id);
      },
    },
    "/program": {
      GET: ProgramController.getAll,
      POST: async (request) => {
        const object = Object.fromEntries((await request.formData()).entries());
        return ProgramController.createOne(object);
      },
    },
    "/program/:id": {
      GET: async (request) => {
        return ProgramController.getOne(request.params.id);
      },
      DELETE: async (request) => {
        return ProgramController.deleteOne(request.params.id);
      },
    },
    "/staff": {
      GET: StaffController.getAll,
      POST: async (request) => {
        const object = Object.fromEntries((await request.formData()).entries());
        return StaffController.createOne(object);
      },
    },
    "/staff/:id": {
      GET: async (request) => {
        return StaffController.getOne(request.params.id);
      },
      DELETE: async (request) => {
        return StaffController.deleteOne(request.params.id);
      },
    },
    "/student": {
      GET: StudentController.getAll,
      POST: async (request) => {
        const object = Object.fromEntries((await request.formData()).entries());
        return StudentController.createOne(object);
      },
    },
    "/student/:enrollment": {
      GET: async (request) => {
        return StudentController.getOneByEnrollment(request.params.enrollment);
      },
      DELETE: async (request) => {
        return StudentController.deleteOneByEnrollment(request.params.enrollment);
      },
    },
  },
});

console.log("Server is running on http://localhost:" + PORT);
