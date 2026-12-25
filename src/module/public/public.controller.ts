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

const getSingleTechnician = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const technician = await publicCategoryService.getSingleTechnicianFromDB({
      id: req.params.id as string,
    });

    if (!technician ) {
      throw new Error("Technician not found");
    }
    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "Technician profile retrieved successfully",
      data: { technician },
    });
  },
);

const getAllTechnicians = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await publicCategoryService.getAllTechniciansFromDB(
      req.query,
    );

    sendRsponse(res, {
      success: true,
      statusCode: httpsStatus.OK,
      message: "Technicians retrieved successfully",
      data: { result },
    });
  },
);
const getAllServices = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        const result = await publicCategoryService.getAllServicesFromDB(
            req.query
        );

        res.status(200).json({
            success: true,
            message: "Services retrieved successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
};

export const publicCategoryController = {
  getAllCategories,
  getSingleTechnician,
  getAllTechnicians,
  getAllServices
};
