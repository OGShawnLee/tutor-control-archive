export type Result<Data, Error> =
  | {
      data: Data;
      error: null;
      status: "Success";
    }
  | {
      data: null;
      error: Error;
      status: "Error";
    };

export namespace Hook {
  export async function useAwait<Data, Error>(
    fn: () => Promise<Data>
  ): Promise<Result<Data, Error>> {
    try {
      return { data: await fn(), error: null, status: "Success" };
    } catch (error) {
      return { data: null, error: error as Error, status: "Error" };
    }
  }
}
