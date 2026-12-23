import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../ulils/catchAsync";
import { sendRsponse } from "../../ulils/sendResponse";
import { technicianService } from "./technician.service";
import httpsStatus from "http-status";

const updateTechnicianProfile = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id as string;

    const payload = req.body;

    const updatedProfile = await technicianService.updateTechnicianProfileInDB(
      userId,
      payload,
    );

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "Technician profile updated successfully",
      data: { updatedProfile },
    });
  },
);

export const technicianControllers = {
  updateTechnicianProfile,
};
