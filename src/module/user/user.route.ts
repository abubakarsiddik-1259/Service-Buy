import { Router } from "express";
import { userControllers } from "./user.controller";
import { UserRole } from "../../../prisma/generated/prisma/enums";
import { auth } from "../../middleware/auth";

const route = Router();

route.post("/register", userControllers.registerUser);

route.get(
  "/me",
  auth(UserRole.CUSTOMER, UserRole.TECHNICIAN),
  userControllers.getMyProfile,
);
export const UserRoutes = route;
