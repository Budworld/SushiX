
import { sql, poolPromise } from '../../../db';
import { TableEntity } from '../entity/table.entity';
import { BookingDTO, AddDishToBookingDTO, FeedbackDTO, PaymentDTO, InvoiceDTO } from '../dto/table.extras.dto';
import { ITableRepository } from '../ITableRepository';

export class TableRepository implements ITableRepository {

  async getTableInfo(eid: number, date: string): Promise<TableEntity[]> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('EID', sql.Int, eid)
      .input('Ngay', sql.Date, date)
      .execute('sp_UpdateBanAnTrangThai');
    return result.recordset as TableEntity[];
  }
    async createTable(dto: TableEntity): Promise<TableEntity> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('TEN_BAN', sql.NVarChar, dto.TEN_BAN)
      .input('TRANG_THAI', sql.NVarChar, dto.TRANG_THAI)
      .execute('sp_CreateTable');
    return result.recordset[0] as TableEntity;
  }
    async updateTable(id: number, dto: TableEntity): Promise<TableEntity> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MA_BAN', sql.Int, id)
      .input('TEN_BAN', sql.NVarChar, dto.TEN_BAN)
      .input('TRANG_THAI', sql.NVarChar, dto.TRANG_THAI)
      .execute('sp_UpdateTable');
    return result.recordset[0] as TableEntity;
  }
    async deleteTable(id: number): Promise<void> {
    const pool = await poolPromise;
    await pool.request()
      .input('MA_BAN', sql.Int, id)
      .execute('sp_DeleteTable');
  }
  async getBookingDetail(MaPhieuDat: number): Promise<TableEntity[]> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, MaPhieuDat)
      .execute('sp_GetBookingDetail');
    return result.recordset as TableEntity[];
  }

  async bookTableOffline(dto: BookingDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, dto.ma_chi_nhanh)
      .input('EID', sql.Int, dto.eid)
      .input('SDT_KH', sql.Char, dto.sdt_kh)
      .input('TenKH', sql.NVarChar, dto.ten_kh)
      .input('MaBan', sql.Int, dto.ma_ban)
      .execute('sp_BookTableOffline');
    return result.recordset;
  }

  async createInvoiceOffline(dto: InvoiceDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, dto.ma_phieu_dat)
      .execute('sp_CreateInvoiceOffline');
    return result.recordset;
  }

  async getInvoiceByBooking(dto: InvoiceDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, dto.ma_phieu_dat)
      .execute('sp_GetInvoiceByBooking');
    return result.recordset;
  }

  async addDishToBooking(dto: AddDishToBookingDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, dto.ma_phieu_dat)
      .input('MaMon', sql.Int, dto.ma_mon)
      .input('SoLuong', sql.Int, dto.so_luong)
      .execute('sp_AddDishToBooking');
    return result.recordset;
  }

  async checkMemberCard(dto: InvoiceDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaPhieuDat', sql.Int, dto.ma_phieu_dat)
      .execute('sp_CheckMemberCard');
    return result.recordset;
  }

  async payment(dto: PaymentDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MaHoaDon', sql.Int, dto.ma_hoa_don)
      .input('SDT_KH_ThanhToan', sql.Char, dto.sdt_kh_thanh_toan)
      .input('DiemSuDung', sql.Int, dto.diem_su_dung)
      .input('MaBan', sql.Int, dto.ma_ban)
      .execute('sp_Payment');
    return result.recordset;
  }

  async feedback(dto: FeedbackDTO): Promise<any> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DiemPhucVu', sql.Int, dto.diem_phuc_vu)
      .input('DiemViTri', sql.Int, dto.diem_vi_tri)
      .input('DiemMonAn', sql.Int, dto.diem_mon_an)
      .input('DiemKhongGian', sql.Int, dto.diem_khong_gian)
      .input('BinhLuan', sql.NVarChar, dto.binh_luan)
      .input('MaHoaDon', sql.Int, dto.ma_hoa_don)
      .execute('sp_Feedback');
    return result.recordset;
  }

  async getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableEntity[]> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MenuBranchId', sql.Int, menuBranchId)
      .input('People', sql.Int, people)
      .input('NextDate', sql.Date, nextDate)
      .execute('sp_GetAvailableTablesOnline');
    return result.recordset as TableEntity[];
  }
}
