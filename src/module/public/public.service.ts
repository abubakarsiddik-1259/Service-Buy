import { prisma } from "../../lib";
import { ITechnicianParams } from "./public.interface";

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

const getSingleTechnicianFromDB = async (params: ITechnicianParams) => {
  const result = await prisma.technicianProfile.findUnique({
    where: {
      id: params.id,
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,

          profilePhoto: true,
        },
      },

      services: {
        where: {
          isActive: true,
        },
        include: {
          category: true,
        },
      },

      reviews: {
        orderBy: {
          createdAt: "desc",
        },
        include: {
          customer: {
            select: {
              id: true,
              name: true,
              profilePhoto: true,
            },
          },
        },
      },
    },
  });

  return result;
};

export const publicCategoryService = {
  getAllCategoriesFromDB,
  getSingleTechnicianFromDB,
};
