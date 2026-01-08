import BusinessRuleException from "@business/service/BusinessRuleException";
import ProgramDAO from "@business/dao/ProgramDAO";
import StudentDAO from "@business/dao/StudentDAO";
import StudentService from "@business/service/StudentService";
import ProgramService from "@business/service/ProgramService";
import StaffController from "@controller/StaffController";

const PORT = 3000;

Bun.serve({
  port: PORT,
  routes: {
    "/": () => new Response("Hello, Daima!"),
    "/program": {
      GET: async () => {
        const { data: programList } = await ProgramDAO.getAll();

        if (programList) {
          return new Response(JSON.stringify(programList), {
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      },
      POST: async (request) => {
        const object = Object.fromEntries((await request.formData()).entries());
        const { error } = await ProgramService.createOne(object);

        if (error) {
          if (error instanceof BusinessRuleException) {
            return new Response(JSON.stringify({ error: error.message }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          if ((error.name = "ValiError")) {
            return new Response(JSON.stringify({ error: error.message }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(null, { status: 201 });
      },
    },
    "/program/:id": {
      GET: async (request) => {
        const id = request.params.id;
        const { data: program } = await ProgramDAO.getOne(id);

        if (program) {
          return new Response(JSON.stringify(program), {
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      },
      DELETE: async (request) => {
        const id = request.params.id;
        const { error } = await ProgramDAO.deleteOne(id);

        if (error) {
          return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(null, { status: 204 });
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
      GET: async () => {
        const { data: studentList } = await StudentDAO.getAll();

        if (studentList) {
          return new Response(JSON.stringify(studentList), {
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      },
      POST: async (request) => {
        const object = Object.fromEntries((await request.formData()).entries());
        const { error } = await StudentService.createOne(object);

        if (error) {
          if (error instanceof BusinessRuleException) {
            return new Response(JSON.stringify({ error: error.message }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          if ((error.name = "ValiError")) {
            return new Response(JSON.stringify({ error: error.message }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(null, {
          status: 201,
          headers: { Location: "/student/" + object.enrollment },
        });
      },
    },
    "/student/:enrollment": {
      GET: async (request) => {
        const enrollment = request.params.enrollment;
        const { data: student } = await StudentDAO.getOneByEnrollment(enrollment);

        if (student) {
          return new Response(JSON.stringify(student), {
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      },
      DELETE: async (request) => {
        const enrollment = request.params.enrollment;
        const { error } = await StudentDAO.deleteOneByEnrollment(enrollment);

        if (error) {
          return new Response(JSON.stringify({ error: "An unexcepted error occurred." }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(null, { status: 204 });
      },
    },
  },
});

console.log("Server is running on http://localhost:" + PORT);
