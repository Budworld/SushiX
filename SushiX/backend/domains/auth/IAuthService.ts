import { LoginDTO, LoginResultDTO } from './dto/auth.dto';

export interface IAuthService {
  login(dto: LoginDTO): Promise<LoginResultDTO>;
}
