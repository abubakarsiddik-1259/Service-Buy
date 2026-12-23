import { prisma } from "../../lib";

const getAllCategoriesFromDB = async () => {
  const result = await prisma.category.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
};

export const publicCategoryService = {
  getAllCategoriesFromDB,
};
