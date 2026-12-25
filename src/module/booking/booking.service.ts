import { prisma } from "../../lib";
import { ICreateBooking } from "./booking.interface";

const createBookingIntoDB = async (
  customerId: string,
  payload: ICreateBooking,
) => {
  const result = await prisma.$transaction(async (tx) => {
    const technician = await tx.technicianProfile.findUnique({
      where: {
        id: payload.technicianId,
      },
    });

    if (!technician) {
      throw new Error("Technician not found");
    }

    const service = await tx.service.findFirst({
      where: {
        id: payload.serviceId,
        isActive: true,
        technicians: {
          some: {
            id: technician.id,
          },
        },
      },
    });

    if (!service) {
      throw new Error("Service not found for this technician");
    }

    const availability = await tx.availability.findFirst({
      where: {
        id: payload.availabilityId,
        technicianId: technician.id,
        isBooked: false,
      },
    });

    if (!availability) {
      throw new Error(
        "Availability not found, already booked, or belongs to another technician",
      );
    }

    const updatedSlot = await tx.availability.updateMany({
      where: {
        id: availability.id,
        technicianId: technician.id,
        isBooked: false,
      },
      data: {
        isBooked: true,
      },
    });

    if (updatedSlot.count === 0) {
      throw new Error("This availability slot is already booked");
    }

    const booking = await tx.booking.create({
      data: {
        customerId,
        technicianId: technician.id,
        serviceId: service.id,
        availabilityId: availability.id,
        address: payload.address,
        description: payload.description,
        totalAmount: service.price,
      },
      include: {
        service: true,
        technician: {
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
        availability: true,
      },
    });

    return booking;
  });

  return result;
};

const getMyBookingsFromDB = async (userId: string, role: string) => {
  let whereCondition: any = {};

  if (role === "CUSTOMER") {
    whereCondition = {
      customerId: userId,
    };
  } else if (role === "TECHNICIAN") {
    const technician = await prisma.technicianProfile.findUnique({
      where: {
        userId: userId,
      },
    });

    if (!technician) {
      throw new Error("Technician profile not found");
    }

    whereCondition = {
      technicianId: technician.id,
    };
  } else {
    throw new Error("Unauthorized role");
  }

  const result = await prisma.booking.findMany({
    where: whereCondition,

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

      // review: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
};

export const bookingService = {
  createBookingIntoDB,
  getMyBookingsFromDB,
};
