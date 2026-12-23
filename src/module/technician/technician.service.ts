import { prisma } from "../../lib";
import { IAvailability, IUpdateProfile } from "./technician.interface";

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

export const technicianService = {
  updateTechnicianProfileInDB,
  updateAvailabilityIntoDB,
};
