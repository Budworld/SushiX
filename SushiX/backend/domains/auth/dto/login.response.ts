export interface LoginResponse {
  success: boolean;
  user?: {
    id: number;
    phone: string;
    fullName: string;
    userType: number;
    // ...other fields nếu cần
  };
  status?: number;
  message?: string;
}
