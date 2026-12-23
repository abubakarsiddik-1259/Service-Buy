import express from "express";
import { categoryController } from "./admin.controller";
import { auth } from "../../middleware/auth";
import { UserRole } from "../../../prisma/generated/prisma/enums";

const router = express.Router();

router.get(
  "/categories",
  auth(UserRole.ADMIN),
  categoryController.getAllCategoriesForAdmin,
);

router.post(
  "/categories",
  auth(UserRole.ADMIN),
  categoryController.createCategory,
);

export const categoryRoutes = router;
