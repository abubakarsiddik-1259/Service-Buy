import { Prisma } from "../../../prisma/generated/prisma/client";
import { prisma } from "../../lib";
import { ITechnicianParams, ITechnicianQuery } from "./public.interface";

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

const getAllTechniciansFromDB = async (query: ITechnicianQuery) => {
  const limit = query.limit ? Number(query.limit) : 10;

  const page = query.page ? Number(query.page) : 1;

  const skip = (page - 1) * limit;

  const sortBy = query.sortBy ? query.sortBy : "createdAt";

  const sortOrder = query.sortOrder ? query.sortOrder : "desc";

  const andCondition: Prisma.TechnicianProfileWhereInput[] = [];

  
  if (query.searchTerm) {
    andCondition.push({
      OR: [
        {
          user: {
            is: {
              name: {
                contains: query.searchTerm,
                mode: "insensitive",
              },
            },
          },
        },
        {
          description: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          location: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
      ],
    });
  }


  if (query.location) {
    andCondition.push({
      location: {
        contains: query.location,
        mode: "insensitive",
      },
    });
  }

  
  if (query.minRate) {
    andCondition.push({
      hourlyRate: {
        gte: Number(query.minRate),
      },
    });
  }

 
  if (query.maxRate) {
    andCondition.push({
      hourlyRate: {
        lte: Number(query.maxRate),
      },
    });
  }

  
  if (query.experience) {
    andCondition.push({
      experience: {
        gte: Number(query.experience),
      },
    });
  }

  
  if (query.skills) {
    andCondition.push({
      skills: {
        has: query.skills,
      },
    });
  }

 
  andCondition.push({
    isAvailable: true,
  });

  const technicians = await prisma.technicianProfile.findMany({
    where: {
      AND: andCondition,
    },

    take: limit,
    skip: skip,

    orderBy: {
      [sortBy]: sortOrder,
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

      services: true,

      reviews: true,
    },
  });

  return technicians;
};

export const publicCategoryService = {
  getAllCategoriesFromDB,
  getSingleTechnicianFromDB,
  getAllTechniciansFromDB,
};
