import { prisma } from "../../lib";
import {
  IAvailability,
  ICreateService,
  IUpdateProfile,
} from "./technician.interface";

const updateTechnicianProfileInDB = async (
  userId: string,
  payload: IUpdateProfile,
) => {
  const isTechnician = await prisma.user.findUnique({
    where: {
      id: userId,
      role: "TECHNICIAN",
    },
  });

  if (!isTechnician) {
    throw new Error("Technician not found!");
  }

  const result = await prisma.technicianProfile.update({
    where: {
      userId,
    },
    data: {
      ...payload,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });

  return result;
};

const updateAvailabilityIntoDB = async (
  userId: string,
  payload: IAvailability[],
) => {
  const technician = await prisma.technicianProfile.findUniqueOrThrow({
    where: {
      userId,
    },
  });

  const result = await prisma.$transaction(async (tx) => {
    await tx.availability.deleteMany({
      where: {
        technicianId: technician.id,
      },
    });

    const availability = await tx.availability.createMany({
      data: payload.map((slot) => ({
        technicianId: technician.id,
        date: new Date(`${slot.date}T00:00:00.000Z`),
        startTime: slot.startTime,
        endTime: slot.endTime,
      })),
    });

    return availability;
  });

  return result;
};

const createServiceIntoDB = async (userId: string, payload: ICreateService) => {
  const technician = await prisma.technicianProfile.findUnique({
    where: {
      userId: userId,
    },
  });

  if (!technician) {
    throw new Error("Technician profile not found");
  }

  const category = await prisma.category.findUnique({
    where: {
      id: payload.categoryId,
    },
  });

  if (!category) {
    throw new Error("Category not found. Invalid categoryId");
  }

  const result = await prisma.service.create({
    data: {
      title: payload.title,
      description: payload.description,

      category: {
        connect: {
          id: category.id,
        },
      },

      technicians: {
        connect: {
          id: technician.id,
        },
      },
    },

    include: {
      category: true,
      technicians: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
    },
  });

  return result;
};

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

export const technicianService = {
  updateTechnicianProfileInDB,
  updateAvailabilityIntoDB,
  createServiceIntoDB,
  getAllCategoriesFromDB,
};
