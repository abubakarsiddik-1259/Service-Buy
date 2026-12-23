import { catchAsync } from "../../ulils/catchAsync";
import { Request, Response, NextFunction } from "express";
import { publicCategoryService } from "./public.service";
import { sendRsponse } from "../../ulils/sendResponse";
import httpsStatus from "http-status";

const getAllCategories = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await publicCategoryService.getAllCategoriesFromDB();

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "Categories retrieved successfully",
      data: { result },
    });
  },
);

export const publicCategoryController = {
  getAllCategories,
};
