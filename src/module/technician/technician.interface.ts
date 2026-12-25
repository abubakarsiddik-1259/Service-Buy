import { BookingStatus } from "../../../prisma/generated/prisma/enums";

export interface IUpdateProfile {
  name?: string;
  email?: string;
  profilePhoto?: string;
  description?: string;
  experience?: number;
  skills?: string[];
  hourlyRate?: number;
  isAvailable?: boolean;
  phone: string;
  location: string;
}

export interface IAvailability {
  date: string;
  startTime: string;
  endTime: string;
}
export interface ICreateService {
    title: string;
    description?: string;
    categoryId: string;
    price: number;
}



export interface IUpdateBookingStatus {
  status: BookingStatus;
}