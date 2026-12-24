import express from "express";
import { publicCategoryController } from "./public.controller";
const router = express.Router();


router.get("/categories", publicCategoryController.getAllCategories);
router.get("/technicians/:id", publicCategoryController.getSingleTechnician);
router.get("/technicians", publicCategoryController.getAllTechnicians);
router.get("/servicesss", publicCategoryController.getAllServices);
export const publicRoutes = router;
