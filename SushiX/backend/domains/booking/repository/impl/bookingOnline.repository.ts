import { poolPromise, sql } from '../../../../db';
import { IBookingOnlineRepository } from '../IBookingOnlineRepository';
import { BookingOnlineRequestDTO } from '../../dto/bookingOnline.request.dto';
import { AddDishToBookingRequest } from '../../dto/booking.request.dto';

export class BookingOnlineRepository implements IBookingOnlineRepository {
  async submitBookingOnline(data: BookingOnlineRequestDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaBan', sql.Int, data.ma_ban)
      .input('MaChiNhanh', sql.Int, data.ma_chi_nhanh)
      .input('NgayDat', sql.Date, data.ngay_dat)
      .input('SoLuongKhach', sql.Int, data.so_luong_khach)
      .input('GioDen', sql.NVarChar, data.gio_den)
      .input('GhiChu', sql.NVarChar, data.ghi_chu)
      .input('SDT_KH', sql.Char, data.sdt_kh)
      .execute('sp_BookTableOnline');
    return result.recordset?.[0] || { success: false, message: 'Đặt bàn online thất bại' };
  }

  async addDishToBooking(dto: AddDishToBookingRequest): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, dto.ma_phieu_dat)
      .input('MaMon', sql.Int, dto.ma_mon)
      .input('SoLuong', sql.Int, dto.so_luong)
      .execute('sp_AddDishToBookingOnline');
    if (result.recordset && result.recordset[0] && result.recordset[0].Success) {
      return { success: true, message: 'Thêm món thành công' };
    }
    return { success: false, message: 'Thêm món thất bại' };
  }
}
