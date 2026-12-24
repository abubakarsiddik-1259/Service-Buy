import { Prisma } from "../../../prisma/generated/prisma/client";
import { prisma } from "../../lib";
import { IServiceQuery, ITechnicianParams, ITechnicianQuery } from "./public.interface";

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



const getAllServicesFromDB = async (query: IServiceQuery) => {

    const limit = query.limit ? Number(query.limit) : 10;

    const page = query.page ? Number(query.page) : 1;

    const skip = (page - 1) * limit;

    const sortBy = query.sortBy ? query.sortBy : "createdAt";

    const sortOrder = query.sortOrder ? query.sortOrder : "desc";

    const andCondition: Prisma.ServiceWhereInput[] = [];

    // Search by Service Title
    if (query.searchTerm) {
        andCondition.push({
            title: {
                contains: query.searchTerm,
                mode: "insensitive"
            }
        });
    }

    // Category Filter
    if (query.categoryId) {
        andCondition.push({
            categoryId: query.categoryId
        });
    }

    // Location Filter
    if (query.location) {
        andCondition.push({
            technicians: {
                some: {
                    location: {
                        contains: query.location,
                        mode: "insensitive"
                    }
                }
            }
        });
    }

    // Only Active Services
    andCondition.push({
        isActive: true
    });

    const services = await prisma.service.findMany({

        where: {
            AND: andCondition
        },

        take: limit,
        skip: skip,

        orderBy: {
            [sortBy]: sortOrder
        },

        include: {
            category: true,

            technicians: {
                where: {
                    isAvailable: true
                },

                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            profilePhoto: true
                        }
                    },

                    reviews: true
                }
            }
        }
    });

    return services;
};











export const publicCategoryService = {
  getAllCategoriesFromDB,
  getSingleTechnicianFromDB,
  getAllTechniciansFromDB,
  getAllServicesFromDB
};
