import mySQL from "@db";
import { Hook, StaffSchema } from "shared";

export default class StaffDAO {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      return await mySQL`INSERT INTO Staff ${mySQL(StaffSchema.getValidInsertStaff(data))}`;
    });
  }

  public static async findOneByEmail(email: string) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Staff WHERE email = ${email}`;

      if (result.length === 0) {
        return undefined;
      }

      return StaffSchema.getValidStaff(result[0]) as StaffSchema.StaffShape;
    });
  }

  public static async getAll() {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Staff`;
      return result.map(StaffSchema.getValidStaff) as StaffSchema.StaffShape[];
    });
  }

  public static async getOne(id: string) {
    return Hook.useAwait(async () => {
      const result = await mySQL`SELECT * FROM Staff WHERE id_staff = ${id}`;
      return StaffSchema.getValidStaff(result[0]) as StaffSchema.StaffShape;
    });
  }

  public static async deleteOne(id: string) {
    return Hook.useAwait(async () => {
      return await mySQL`DELETE FROM Staff WHERE id_staff = ${id}`;
    });
  }
}
