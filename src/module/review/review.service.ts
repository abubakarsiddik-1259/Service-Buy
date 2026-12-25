import { prisma } from "../../lib";

const createReviewIntoDB = async (userId: string, payload: any) => {
  const booking = await prisma.booking.findFirst({
    where: {
      id: payload.bookingId,
      customerId: userId,
    },
  });

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (booking.status !== "COMPLETED") {
    throw new Error("Booking is not completed yet");
  }

  const review = await prisma.review.findUnique({
    where: {
      bookingId: payload.bookingId,
    },
  });

  if (review) {
    throw new Error("You already reviewed this booking");
  }

  const result = await prisma.review.create({
    data: {
      bookingId: payload.bookingId,
      customerId: userId,
      technicianId: booking.technicianId,
      rating: payload.rating,
      comment: payload.comment,
    },
  });

  return result;
};

export const reviewService = {
  createReviewIntoDB,
};
