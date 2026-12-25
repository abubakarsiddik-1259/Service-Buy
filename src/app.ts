import cookieParser from "cookie-parser";
import express, { Application, NextFunction, Request, Response } from "express";
import cors from "cors";
import config from "./config";
import { UserRoutes } from "./module/user/user.route";
import { authRotes } from "./auth/auth.route";
import { technicianRoutes } from "./module/technician/technician.route";
import { categoryRoutes } from "./module/admin/admin.route";
import { publicRoutes } from "./module/public/public.route";
import { BookingRoutes } from "./module/booking/booking.route";
import { paymentRoutes } from "./module/payment/payment.route";
import { reviewRoutes } from "./module/review/review.route";
import { notFound } from "./middleware/notFound";
import { globalErrorHandler } from "./middleware/globalErrorHandler";

const app: Application = express();

app.use(
  cors({
    origin: config.app_url,
    credentials: true,
  }),
);
app.use(express.urlencoded({
  extended: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", UserRoutes);
app.use("/api/auth", authRotes)
app.use("/api/technician", technicianRoutes)

app.use("/api/admin", categoryRoutes);
app.use("/api", publicRoutes);
app.use("/api/bookings", BookingRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reviews", reviewRoutes);






app.use(notFound)
app.use(globalErrorHandler)


export default app;
