import express from "express";
import { BookingController } from "./booking.controller";
import { auth } from "../../middleware/auth";
import { UserRole } from "../../../prisma/generated/prisma/enums";

const router = express.Router();

router.post(
    "/",
    auth(UserRole.CUSTOMER),
    BookingController.createBooking
);
router.get(
    "/",
    auth(UserRole.CUSTOMER,UserRole.TECHNICIAN),
    BookingController.getMyBookings
);


export const BookingRoutes = router;