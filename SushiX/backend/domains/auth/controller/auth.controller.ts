import { Request, Response } from 'express';
import { AuthService } from '../service/auth.service';
import { LoginRequest } from '../dto/login.request';
import { LoginResponse } from '../dto/login.response';

const authService = new AuthService();

export const login = async (req: Request, res: Response) => {
  try {
    const loginRequest: LoginRequest = {
      phone: req.body.phone,
      password: req.body.password,
      userType: req.body.userType
    };
    const result: LoginResponse = await authService.login(loginRequest);
    res.status(result.status || (result.success ? 200 : 500)).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi server', error });
  }
};
