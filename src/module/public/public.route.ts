import express from "express";
import { publicCategoryController } from "./public.controller";
const router = express.Router();

// Public Routes
router.get("/", publicCategoryController.getAllCategories);

export const publicRoutes = router;
