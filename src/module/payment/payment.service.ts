import config from "../../config";
import { prisma } from "../../lib";
import { ICreatePayment } from "./payment.interface";
import crypto from "crypto";

const createPaymentIntoDB = async (userId: string, payload: ICreatePayment) => {
  const booking = await prisma.booking.findUnique({
    where: {
      id: payload.bookingId,
    },
    include: {
      customer: true,
    },
  });

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (booking.customerId !== userId) {
    throw new Error("You are not allowed to pay for this booking");
  }

  if (booking.status !== "ACCEPTED") {
    throw new Error("Only accepted bookings can be paid");
  }

  const amount = Number(booking.totalAmount);

  if (!Number.isFinite(amount) || amount < 10 || amount > 500000) {
    throw new Error("Invalid payment amount");
  }

  const existingPayment = await prisma.payment.findUnique({
    where: {
      bookingId: booking.id,
    },
  });

  if (existingPayment?.status === "COMPLETED") {
    throw new Error("This booking is already paid");
  }

  const transactionId = `FIX${crypto.randomUUID().replace(/-/g, "")}`;

  const payment = await prisma.payment.upsert({
    where: {
      bookingId: booking.id,
    },
    update: {
      amount: booking.totalAmount,
      transactionId,
      paymentUrl: null,
      status: "PENDING",
    },
    create: {
      bookingId: booking.id,
      amount: booking.totalAmount,
      transactionId,
      status: "PENDING",
    },
  });

  const storeId = config.your_store_id;
  const storePassword = config.your_store_password;
  const backendUrl = config.backed_url;

  if (!storeId || !storePassword || !backendUrl) {
    throw new Error("SSLCommerz environment variables missing");
  }

  const isLive = config.sslcommerz_is_live === "true";

  const sslUrl = isLive
    ? "https://securepay.sslcommerz.com/gwprocess/v4/api.php"
    : "https://sandbox.sslcommerz.com/gwprocess/v4/api.php";

  const formData = new URLSearchParams({
    store_id: storeId,
    store_passwd: storePassword,
    total_amount: amount.toFixed(2),
    currency: "BDT",
    tran_id: transactionId,

    success_url: `${backendUrl}/api/payments/confirm`,
    fail_url: `${backendUrl}/api/payments/confirm`,
    cancel_url: `${backendUrl}/api/payments/confirm`,

    cus_name: booking.customer.name,
    cus_email: booking.customer.email,
    cus_add1: booking.address,
    cus_city: "Mymensingh",
    cus_country: "Bangladesh",
    cus_phone: "01700000000",

    shipping_method: "NO",
    product_name: "FixItNow Home Service",
    product_category: "Home Service",
    product_profile: "general",
    num_of_item: "1",
  });

  const response = await fetch(sslUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("SSLCommerz request failed");
  }

  const sslResponse = await response.json();

  if (sslResponse.status !== "SUCCESS" || !sslResponse.GatewayPageURL) {
    throw new Error(
      sslResponse.failedreason || "Payment session creation failed",
    );
  }

  const updatedPayment = await prisma.payment.update({
    where: {
      id: payment.id,
    },
    data: {
      paymentUrl: sslResponse.GatewayPageURL,
    },
  });

  return updatedPayment;
};
const confirmPaymentIntoDB = async (payload: any) => {
  if (!payload) {
    throw new Error("Payment data is missing");
  }

  const { val_id, tran_id } = payload;

  if (!val_id || !tran_id) {
    throw new Error("Payment validation data is missing");
  }

  const payment = await prisma.payment.findUnique({
    where: {
      transactionId: tran_id,
    },
  });

  if (!payment) {
    throw new Error("Payment not found");
  }

  if (payment.status === "COMPLETED") {
    return payment;
  }

  const storeId = config.your_store_id!;
  const storePassword = config.your_store_password!;

  const isLive = config.sslcommerz_is_live === "true";

  const baseUrl = isLive
    ? "https://securepay.sslcommerz.com"
    : "https://sandbox.sslcommerz.com";

  const verifyUrl = new URL(`${baseUrl}/validator/api/validationserverAPI.php`);

  verifyUrl.searchParams.append("val_id", val_id);
  verifyUrl.searchParams.append("store_id", storeId);
  verifyUrl.searchParams.append("store_passwd", storePassword);
  verifyUrl.searchParams.append("format", "json");

  const response = await fetch(verifyUrl);

  if (!response.ok) {
    throw new Error("SSLCommerz verification request failed");
  }

  const data = await response.json();

  if (
    !["VALID", "VALIDATED"].includes(data.status) ||
    data.tran_id !== payment.transactionId ||
    data.currency !== "BDT" ||
    Number(data.amount).toFixed(2) !== Number(payment.amount).toFixed(2)
  ) {
    throw new Error("Payment verification failed");
  }

  const result = await prisma.payment.update({
    where: {
      id: payment.id,
    },
    data: {
      status: "COMPLETED",
      paidAt: new Date(),
    },
  });

  return result;
};

const getMyPaymentsFromDB = async (userId: string) => {
  const result = await prisma.payment.findMany({
    where: {
      booking: {
        customerId: userId,
      },
    },
    include: {
      booking: {
        select: {
          id: true,
          address: true,
          status: true,
          totalAmount: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return result;
};

const getPaymentDetailsFromDB = async (userId: string, paymentId: string) => {
  const payment = await prisma.payment.findFirst({
    where: {
      id: paymentId,
      booking: {
        customerId: userId,
      },
    },
    include: {
      booking: {
        select: {
          id: true,
          address: true,
          description: true,
          totalAmount: true,
          status: true,
          service: {
            select: {
              title: true,
            },
          },
        },
      },
    },
  });

  if (!payment) {
    throw new Error("Payment not found");
  }

  return payment;
};

export const paymentService = {
  createPaymentIntoDB,
  confirmPaymentIntoDB,
  getMyPaymentsFromDB,
  getPaymentDetailsFromDB,
};
