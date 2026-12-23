import { prisma } from "../../lib";
import { IUpdateProfile } from "./technician.interface";

const updateTechnicianProfileInDB = async (userId: string, payload: IUpdateProfile) => {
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
export const technicianService = {
updateTechnicianProfileInDB
};
