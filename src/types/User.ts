export interface User {
  id: number;
  name: string;
  email: string;
  expire: string;
  message: string;
  address: string;
  username: string;
  resumeUrl: string;
  profileUrl: string;
  experience: string;
  phoneNumber: string;
  walletAddress: string;
  specialization: string;
  role: "PATIENT" | "DOCTOR" | "ADMIN" | "LAB_TECHNICIAN";
}
