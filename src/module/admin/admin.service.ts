import { prisma } from "../../lib";
import { ICreateCategory } from "./admin.interface";

const createCategoryIntoDB = async (payload: ICreateCategory) => {
  const result = await prisma.category.create({
    data: payload,
  });

  return result;
};

const getAllCategoriesForAdminFromDB = async () => {
  const result = await prisma.category.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
};

export const categoryService = {
  createCategoryIntoDB,

  getAllCategoriesForAdminFromDB,
};
