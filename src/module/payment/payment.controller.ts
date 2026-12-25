import { Request, Response } from "express";
import { paymentService } from "./payment.service";
import { catchAsync } from "../../ulils/catchAsync";
import { sendRsponse } from "../../ulils/sendResponse";
import httpsStatus from "http-status";
const createPayment = catchAsync(async (req: Request, res: Response) => {
  const result = await paymentService.createPaymentIntoDB(
    req.user!.id,
    req.body,
  );

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.CREATED,
    message: "Payment session created successfully",
    data: {
      paymentId: result.id,
      bookingId: result.bookingId,
      amount: result.amount,
      status: result.status,
      paymentUrl: result.paymentUrl,
    },
  });
});

const confirmPayment = catchAsync(async (req: Request, res: Response) => {
  const result = await paymentService.confirmPaymentIntoDB(req.body);

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message:
      result.status === "COMPLETED"
        ? "Payment confirmed successfully"
        : "Payment confirmation is pending",
    data: result,
  });
});

const getMyPayments = catchAsync(async (req: Request, res: Response) => {
  const result = await paymentService.getMyPaymentsFromDB(req.user!.id);

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "Payment history retrieved successfully",
    data: { result },
  });
});

const getPaymentDetails = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw new Error("Invalid Payment ID");
  }

  const result = await paymentService.getPaymentDetailsFromDB(req.user!.id, id);

  sendRsponse(res, {
    success: true,
    statusCode: httpsStatus.OK,
    message: "Payment details retrieved successfully",
    data: { result },
  });
});
export const paymentController = {
  createPayment,
  confirmPayment,
  getMyPayments,
  getPaymentDetails,
};
