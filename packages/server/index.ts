const PORT = 3000;

Bun.serve({
  port: PORT,
  routes: {
    "/": () => new Response("Hello, Daima!"),
  },
});

console.log("Server is running on http://localhost:" + PORT);
