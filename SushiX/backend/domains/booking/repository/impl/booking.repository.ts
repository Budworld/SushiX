import { poolPromise, sql } from '../../../../db';
import { IBookingRepository } from '../IBookingRepository';
import { BookingEntity } from '../../entity/booking.entity';
import { BookTableOfflineRequest, AddDishToBookingRequest } from '../../dto/booking.request.dto';
import { BookTableOfflineResponse, AddDishToBookingResponse } from '../../dto/booking.response.dto';

export class BookingRepository implements IBookingRepository {
  async bookTableOffline(dto: BookTableOfflineRequest): Promise<BookTableOfflineResponse> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, dto.ma_chi_nhanh)
      .input('EID', sql.Int, dto.eid)
      .input('SDT_KH', sql.Char, dto.sdt_kh)
      .input('TenKH', sql.NVarChar, dto.ten_kh)
      .input('MaBan', sql.Int, dto.ma_ban)
      .execute('sp_BookTableOffline');
    if (result.recordset && result.recordset[0] && result.recordset[0].BookingId) {
      return { success: true, message: 'Đặt bàn thành công', bookingId: result.recordset[0].BookingId };
    }
    return { success: false, message: 'Đặt bàn thất bại' };
  }

  async getBookingDetail(MaPhieuDat: number): Promise<BookingEntity[]> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, MaPhieuDat)
      .execute('sp_GetBookingDetail');
    return result.recordset as BookingEntity[];
  }

  async addDishToBooking(dto: AddDishToBookingRequest): Promise<AddDishToBookingResponse> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, dto.ma_phieu_dat)
      .input('MaMon', sql.Int, dto.ma_mon)
      .input('SoLuong', sql.Int, dto.so_luong)
      .execute('sp_AddDishToBooking');
    if (result.recordset && result.recordset[0] && result.recordset[0].Success) {
      return { success: true, message: 'Thêm món thành công' };
    }
    return { success: false, message: 'Thêm món thất bại' };
  }
}
