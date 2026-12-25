import { Request, Response } from "express";
import { reviewService } from "./review.service";
import { catchAsync } from "../../ulils/catchAsync";
import httpsStatus from "http-status";
import { sendRsponse } from "../../ulils/sendResponse";

const createReview = catchAsync(async (req: Request, res: Response) => {
  const result = await reviewService.createReviewIntoDB(req.user!.id, req.body);

  res.status(201).json({
    success: true,
    message: "Review created successfully",
    data: result,
  });
  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "Review created successfully",
    data: { result },
  });
});

export const reviewController = {
  createReview,
};
