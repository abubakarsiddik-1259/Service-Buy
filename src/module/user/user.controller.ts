import { Request, Response, NextFunction } from "express";
import { catchAsync } from "../../ulils/catchAsync";

import { sendRsponse } from "../../ulils/sendResponse";
import httpsStatus from "http-status";
import { userServices } from "./user.service";

const registerUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;

    const user = await userServices.registerUserIntoDB(payload);

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.CREATED,
      message: "User register successfully",
      data: { user },
    });
  },
);

export const userControllers = {
  registerUser,
};
