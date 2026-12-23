import bcrypt from "bcryptjs";
import { prisma } from "../../lib";
import { RegisterUserPayload } from "./user.interface";
import config from "../../config";

const registerUserIntoDB = async (payload: RegisterUserPayload) => {
  const { name, email, password, profilePhoto, role } = payload;

  const isUserExist = await prisma.user.findUnique({
    where: { email },
  });

  if (isUserExist) {
    throw new Error("User with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(
    password,
    Number(config.bcrypt_salet_round),
  );

  const user = await prisma.$transaction(async (tx) => {
    const createdUser = await tx.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    if (role === "TECHNICIAN") {
      await tx.technicianProfile.create({
        data: {
          userId: createdUser.id,
          profilePhoto,
        },
      });

      return await tx.user.findUnique({
        where: {
          id: createdUser.id,
        },
        omit: {
          password: true,
        },
        include: {
          technicianProfile: true,
        },
      });
    }

    return await tx.user.findUnique({
      where: {
        id: createdUser.id,
      },
      omit: {
        password: true,
      },
    });
  });

  return user;
};

const getMyProfileIntoDB = async (userId: string) => {
  const user = await prisma.user.findFirstOrThrow({
    where: { id: userId },
    omit: {
      password: true,
    },
    include: {
      technicianProfile: true,
    },
  });

  return { user };
};

export const userServices = {
  registerUserIntoDB,
  getMyProfileIntoDB,
};
