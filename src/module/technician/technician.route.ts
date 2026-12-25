import { Router } from "express";
import { auth } from "../../middleware/auth";
import { UserRole } from "../../../prisma/generated/prisma/enums";
import { technicianControllers } from "./technician.controller";

const route = Router();

route.post(
  "/profile",
  auth(UserRole.TECHNICIAN),
  technicianControllers.updateTechnicianProfile,
);

route.put(
  "/availability",
  auth(UserRole.TECHNICIAN),
  technicianControllers.updateAvailability,
);
route.post(
  "/my-service",
  auth(UserRole.TECHNICIAN),
  technicianControllers.createService,
);
route.get(
  "/categories",
  auth(UserRole.TECHNICIAN),
  technicianControllers.getAllCategories,
);
route.patch(
    "/bookings/:id",
    auth(UserRole.CUSTOMER,UserRole.TECHNICIAN),
    technicianControllers.updateBookingStatus
);
export const technicianRoutes = route;
