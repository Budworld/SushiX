import { LoginDTO, LoginResultDTO } from './dto/auth.dto';

export interface IAuthRepository {
  login(dto: LoginDTO): Promise<LoginResultDTO>;
}
