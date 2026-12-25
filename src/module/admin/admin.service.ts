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

const getAllBookingsFromDB = async () => {
  const result = await prisma.booking.findMany({
    include: {
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
          profilePhoto: true,
        },
      },
      technician: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              profilePhoto: true,
            },
          },
        },
      },
      service: {
        include: {
          category: true,
        },
      },
      availability: true,
      payment: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
};
const updateUserStatusIntoDB = async (
  userId: string,
  status: "ACTIVE" | "BLOCKED",
) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const result = await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      status,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    },
  });

  return result;
};

const getAllUsersFromDB = async () => {
  const result = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      profilePhoto: true,
      role: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
};

export const adminService = {
  createCategoryIntoDB,
  getAllCategoriesForAdminFromDB,
  getAllBookingsFromDB,
  updateUserStatusIntoDB,
  getAllUsersFromDB,
};
