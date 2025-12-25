export interface LoginDTO {
  phone: string;
  password: string;
  userType: number;
}

export interface LoginResultDTO {
  success: boolean;
  data?: any;
  status?: number;
  message?: string;
}
