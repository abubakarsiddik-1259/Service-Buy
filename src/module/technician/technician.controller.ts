import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../ulils/catchAsync";
import { sendRsponse } from "../../ulils/sendResponse";
import { technicianService } from "./technician.service";
import httpsStatus from "http-status";

const updateTechnicianProfile = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id as string;

    const payload = req.body;

    const techicianProfile =
      await technicianService.updateTechnicianProfileInDB(userId, payload);

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "Technician profile updated successfully",
      data: { techicianProfile },
    });
  },
);

const updateAvailability = catchAsync(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new Error("Unauthorized");
  }
  const result = await technicianService.updateAvailabilityIntoDB(
    req.user.id,
    req.body,
  );

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "Availability updated successfully",
    data: { result },
  });
});

const createService = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new Error("User not authenticated");
    }
    const userId = req.user.id;

    const result = await technicianService.createServiceIntoDB(
      userId,
      req.body,
    );

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.CREATED,
      message: "Service created successfully",
      data: { result },
    });
  },
);

const getAllCategories = catchAsync(async (req: Request, res: Response) => {
  const result = await technicianService.getAllCategoriesFromDB();

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "Categories retrieved successfully",
    data: { result },
  });
});



const updateBookingStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const userId = req.user.id;
    const bookingId = req.params.id;
if (!bookingId || Array.isArray(bookingId)) {
  throw new Error("Invalid Booking ID");
}
    const result = await technicianService.updateBookingStatusIntoDB(
      userId,
      bookingId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Booking status updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};




export const technicianControllers = {
  updateTechnicianProfile,
  updateAvailability,
  createService,
  getAllCategories,
   updateBookingStatus,
};
