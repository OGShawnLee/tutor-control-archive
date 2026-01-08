import BusinessRuleException from "@business/service/BusinessRuleException";
import StaffDAO from "@business/dao/StaffDAO";
import { Hook, StaffSchema } from "shared";

export default class StaffService {
  public static async createOne(data: unknown) {
    return Hook.useAwait(async () => {
      const staff = StaffSchema.getValidInsertStaff(data);
      const existingStaffResult = await StaffDAO.findOneByEmail(staff.email);

      if (existingStaffResult.error) {
        throw existingStaffResult.error;
      }

      if (existingStaffResult.data) {
        throw new BusinessRuleException(
          "Cannot create Staff because a Staff with this email already exists."
        );
      }

      const { error: err } = await StaffDAO.createOne(staff);

      if (err) {
        throw err;
      }
    });
  }
}
