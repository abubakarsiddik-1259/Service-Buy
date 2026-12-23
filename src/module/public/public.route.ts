import express from "express";
import { publicCategoryController } from "./public.controller";
const router = express.Router();

// Public Routes
router.get("/categories", publicCategoryController.getAllCategories);
router.get("/technicians/:id", publicCategoryController.getSingleTechnician);
export const publicRoutes = router;
