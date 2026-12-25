import { Request, Response, NextFunction } from "express";

import { sendRsponse } from "../../ulils/sendResponse";
import httpsStatus from "http-status";
import { catchAsync } from "../../ulils/catchAsync";
import { adminService } from "./admin.service";

const createCategory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await adminService.createCategoryIntoDB(req.body);

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.CREATED,
      message: "Category created successfully",
      data: { result },
    });
  },
);

const getAllCategoriesForAdmin = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await adminService.getAllCategoriesForAdminFromDB();

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "All categories retrieved successfully",
      data: { result },
    });
  },
);
const getAllBookings = catchAsync(async (req: Request, res: Response) => {
  const result = await adminService.getAllBookingsFromDB();

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "All bookings retrieved successfully",
    data: {
      bookings: result,
    },
  });
});
const updateUserStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!id || Array.isArray(id)) {
    throw new Error("Invalid user ID");
  }

  const result = await adminService.updateUserStatusIntoDB(id, status);

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message:
      status === "BANNED"
        ? "User banned successfully"
        : "User unbanned successfully",
    data: {
      user: result,
    },
  });
});

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const result = await adminService.getAllUsersFromDB();

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "All users retrieved successfully",
    data: {
      users: result,
    },
  });
});

export const adminController = {
  createCategory,
  getAllCategoriesForAdmin,
  getAllBookings,
  updateUserStatus,
  getAllUsers,
};
