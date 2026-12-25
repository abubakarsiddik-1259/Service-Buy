export interface ICreateBooking {
    technicianId: string;
    serviceId: string;
    availabilityId: string;
    address: string;
    description?: string;
}