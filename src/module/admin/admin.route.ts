import express from "express";
import { adminController } from "./admin.controller";
import { auth } from "../../middleware/auth";
import { UserRole } from "../../../prisma/generated/prisma/enums";

const router = express.Router();

router.get(
  "/categories",
  auth(UserRole.ADMIN),
  adminController.getAllCategoriesForAdmin,
);

router.post(
  "/categories",
  auth(UserRole.ADMIN),
  adminController.createCategory,
);
router.get(
  "/bookings",
   auth(UserRole.ADMIN),
  adminController.getAllBookings
);
router.patch(
  "/users/:id",
   auth(UserRole.ADMIN),
  adminController.updateUserStatus
);
router.get(
  "/users",
 auth(UserRole.ADMIN),
  adminController.getAllUsers
);
export const categoryRoutes = router;
