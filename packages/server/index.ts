import StudentDAO from "@business/dao/StudentDAO";
import BusinessRuleException from "@business/service/BusinessRuleException";
import StudentService from "@business/service/StudentService";

const PORT = 3000;

Bun.serve({
  port: PORT,
  routes: {
    "/": () => new Response("Hello, Daima!"),
    "/student": {
      GET: async () => {
        const { data: studentList } = await StudentDAO.getAll();

        if (studentList) {
          return new Response(JSON.stringify(studentList), {
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(
          JSON.stringify({ error: "An unexcepted error occurred." }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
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

          return new Response(
            JSON.stringify({ error: "An unexcepted error occurred." }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            }
          );
        }

        return new Response(null, {
          status: 201,
          headers: { Location: "/student/" + object.enrollment },
        });
      },
    },
    "/student/:enrollment": async (request) => {
      const enrollment = request.params.enrollment;
      const { data: student } = await StudentDAO.getOneByEnrollment(enrollment);

      if (student) {
        return new Response(JSON.stringify(student), {
          headers: { "Content-Type": "application/json" },
        });
      }

      return new Response(
        JSON.stringify({ error: "An unexcepted error occurred." }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    },
  },
});

console.log("Server is running on http://localhost:" + PORT);
