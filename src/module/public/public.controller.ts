import { catchAsync } from "../../ulils/catchAsync";
import { Request, Response, NextFunction } from "express";
import { publicCategoryService } from "./public.service";
import { sendRsponse } from "../../ulils/sendResponse";
import httpsStatus from "http-status";
import { technicianService } from "../technician/technician.service";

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

const getSingleTechnician = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await publicCategoryService.getSingleTechnicianFromDB({
      id: req.params.id as string,
    });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Technician not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Technician profile retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const publicCategoryController = {
  getAllCategories,
  getSingleTechnician,
};
