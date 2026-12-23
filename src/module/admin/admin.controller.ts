import { Request, Response, NextFunction } from "express";
import { categoryService } from "./admin.service";
import { sendRsponse } from "../../ulils/sendResponse";
import httpsStatus from "http-status";
import { catchAsync } from "../../ulils/catchAsync";

const createCategory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await categoryService.createCategoryIntoDB(req.body);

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
    const result = await categoryService.getAllCategoriesForAdminFromDB();

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "All categories retrieved successfully",
      data: { result },
    });
  },
);

export const categoryController = {
  createCategory,

  getAllCategoriesForAdmin,
};
