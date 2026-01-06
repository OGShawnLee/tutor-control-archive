import StudentDAO from "@business/dao/StudentDAO";

const PORT = 3000;

Bun.serve({
  port: PORT,
  routes: {
    "/": () => new Response("Hello, Daima!"),
    "/students": async () => {
      const { data: studentList, status, error } = await StudentDAO.getAll();

      if (status === "Success") {
        return new Response(JSON.stringify(studentList), {
          headers: { "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ error }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    },
  },
});

console.log("Server is running on http://localhost:" + PORT);
