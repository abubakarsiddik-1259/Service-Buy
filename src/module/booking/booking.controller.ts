import { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service";


const createBooking = async (
    req: Request,
    res: Response
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        const customerId = req.user.id;

        const result = await bookingService.createBookingIntoDB(
            customerId,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: result
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Booking creation failed"
        });
    }
};





const getMyBookings = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      throw new Error("User not authenticated");
    }

    const result = await bookingService.getMyBookingsFromDB(
      req.user.id,
      req.user.role
    );

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};










export const BookingController = {
    createBooking,
    getMyBookings,
   
};