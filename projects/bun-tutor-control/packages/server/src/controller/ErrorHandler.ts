import BusinessRuleException from "@business/service/BusinessRuleException";

export default class ErrorHandler {
  public static getErrorResponse(error: unknown) {
    if (
      error instanceof BusinessRuleException ||
      (error instanceof Error && error.name == "ValiError")
    ) {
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
}
