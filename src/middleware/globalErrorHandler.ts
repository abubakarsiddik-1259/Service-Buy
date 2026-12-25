import { NextFunction, Request, Response } from "express";
import httpsStatus from "http-status";
import { Prisma } from "../../prisma/generated/prisma/client";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode;
  let errorMessage = err.message || "internal Server Error";
  let errorName = err.name || "internal Server Error";

  if (err instanceof Prisma.PrismaClientInitializationError) {
    statusCode = httpsStatus.BAD_REQUEST;
    errorMessage = "You have provided incorrect field type of missing fields.";
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = httpsStatus.BAD_REQUEST;
      errorMessage = "Duplicate key Error";
    } else if (err.code === "P2003") {
      statusCode = httpsStatus.BAD_REQUEST;
      errorMessage = "Foreign key constraint failed";
    } else if (err.code === "2025") {
      statusCode = httpsStatus.BAD_REQUEST;
      errorMessage =
        " An operation faild because it depends on one or more records that were required but not found";
    }
  } else if (err instanceof Prisma.PrismaClientInitializationError) {
    if (err.errorCode === "P1000") {
      ((statusCode = httpsStatus.UNAUTHORIZED),
        (errorMessage =
          "Authentication failed against database server.Plese check your credentials"));
    } else if (err.errorCode === "P1001") {
      statusCode = httpsStatus.BAD_REQUEST;
      errorMessage = "Can't reach database server";
    }
  } else if (err instanceof Prisma.PrismaClientUnknownRequestError) {
    statusCode = httpsStatus.INTERNAL_SERVER_ERROR;

    errorMessage = "Error occured during query execution";
  }
  res.status(httpsStatus.INTERNAL_SERVER_ERROR).json({
    success: false,
    statusCode: statusCode || httpsStatus.INTERNAL_SERVER_ERROR,
    name: errorName,
    message: err.message,
    error: err.stack,
  });
};
