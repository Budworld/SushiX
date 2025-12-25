import { LoginRequest } from '../dto/login.request';
import { UserEntity } from '../entity/user.entity';
import { sql, poolPromise } from '../../../db';

export class AuthRepository {
  async login(request: LoginRequest): Promise<UserEntity | null> {
    try {
      const procName = request.userType == 1 ? 'sp_DangNhapKhachHang' : 'sp_DangNhapNhanVien';
      const pool = await poolPromise;
      const result = await pool.request()
        .input('SDT', sql.NVarChar, request.phone)
        .input('MatKhau', sql.NVarChar, request.password)
        .output('KetQua', sql.Int)
        .execute(procName);
      const ketQua = result.output.KetQua;
      if (ketQua === 1 && result.recordset && result.recordset[0]) {
        const user: UserEntity = {
          id: result.recordset[0].id,
          phone: result.recordset[0].phone,
          fullName: result.recordset[0].fullName,
          userType: result.recordset[0].userType
        };
        return user;
      }
      return null;
    } catch (error) {
      return null;
    }
  }
}
