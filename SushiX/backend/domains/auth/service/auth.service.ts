import { LoginRequest } from '../dto/login.request';
import { LoginResponse } from '../dto/login.response';
import { AuthRepository } from '../repository/auth.repository';
import { UserEntity } from '../entity/user.entity';

export class AuthService {
  private authRepository: AuthRepository;
  constructor() {
    this.authRepository = new AuthRepository();
  }

  async login(request: LoginRequest): Promise<LoginResponse> {
    const user: UserEntity | null = await this.authRepository.login(request);
    if (user) {
      return {
        success: true,
        user: {
          id: user.id,
          phone: user.phone,
          fullName: user.fullName,
          userType: user.userType
        },
        status: 200
      };
    } else {
      return {
        success: false,
        status: 401,
        message: 'Sai thông tin đăng nhập hoặc tài khoản không tồn tại'
      };
    }
  }
}
