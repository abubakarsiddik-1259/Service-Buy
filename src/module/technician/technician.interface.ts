export interface IUpdateProfile {
  name?: string;
  email?: string;
  profilePhoto?: string;
  description?: string;
  experience?: number;
  skills?: string[];
  hourlyRate?: number;
  isAvailable?: boolean;
}