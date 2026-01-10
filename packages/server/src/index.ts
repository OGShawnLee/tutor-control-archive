import IssueController from "@controller/IssueController";
import ProgramController from "@controller/ProgramController";
import StaffController from "@controller/StaffController";
import StudentController from "@controller/StudentController";
import { Hono } from "hono";
import { Utility } from "@Utility";

const app = new Hono();

app.get("/", (c) => c.text("Hello, Daima!"));

app.get("/issue", IssueController.getAll);
app.post("/issue", async (c) => {
  return IssueController.createOne(Utility.getObjectFromFormData(await c.req.formData()));
});
app.get("/issue/:id", (c) => IssueController.getOne(c.req.param().id));
app.delete("/issue/:id", (c) => IssueController.deleteOne(c.req.param().id));

app.get("/program", ProgramController.getAll);
app.post("/program", async (c) => {
  return ProgramController.createOne(Utility.getObjectFromFormData(await c.req.formData()));
});
app.get("/program/:id", (c) => ProgramController.getOne(c.req.param().id));
app.delete("/program/:id", (c) => ProgramController.deleteOne(c.req.param().id));

app.get("/staff", StaffController.getAll);
app.post("/staff", async (c) => {
  return StaffController.createOne(Utility.getObjectFromFormData(await c.req.formData()));
});
app.get("/staff/:id", (c) => StaffController.getOne(c.req.param().id));
app.delete("/staff/:id", (c) => StaffController.deleteOne(c.req.param().id));

app.get("/student", StudentController.getAll);
app.post("/student", async (c) => {
  return StudentController.createOne(Utility.getObjectFromFormData(await c.req.formData()));
});
app.get("/student/:enrollment", (c) => {
  return StudentController.getOneByEnrollment(c.req.param().enrollment);
});
app.delete("/student/:enrollment", (c) => {
  return StudentController.deleteOneByEnrollment(c.req.param().enrollment);
});

export default app;
