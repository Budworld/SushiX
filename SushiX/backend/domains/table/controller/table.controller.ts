import { Request, Response } from 'express';
import { ITableService } from '../ITableService';
import { TableService } from '../service/table.service';
import { BookingDTO, AddDishToBookingDTO, FeedbackDTO, PaymentDTO, InvoiceDTO } from '../dto/table.extras.dto';
import { TableRepository } from '../repository/table.repository';
import { TableDTO } from '../dto/table.dto';

const tableService: ITableService = new TableService(new TableRepository());

export const getTableInfo = async (req: Request, res: Response) => {
  try {
    const { eid, date } = req.query;
    const result: TableDTO[] = await tableService.getTableInfo(Number(eid), String(date));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách bàn' });
  }
};

export const getBookingDetail = async (req: Request, res: Response) => {
  try {
    const { MaPhieuDat } = req.query;
    const result = await tableService.getBookingDetail(Number(MaPhieuDat));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy chi tiết phiếu đặt' });
  }
};

export const bookTableOffline = async (req: Request, res: Response) => {
  try {
    const dto: BookingDTO = {
      ma_chi_nhanh: Number(req.body.ma_chi_nhanh),
      eid: Number(req.body.eid),
      sdt_kh: String(req.body.sdt_kh),
      ten_kh: String(req.body.ten_kh),
      ma_ban: Number(req.body.ma_ban)
    };
    const result = await tableService.bookTableOffline(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi tạo phiếu đặt bàn' });
  }
};

export const createInvoiceOffline = async (req: Request, res: Response) => {
  try {
    const dto: InvoiceDTO = { ma_phieu_dat: Number(req.body.ma_phieu_dat) };
    const result = await tableService.createInvoiceOffline(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi tạo hóa đơn' });
  }
};

export const getInvoiceByBooking = async (req: Request, res: Response) => {
  try {
    const dto: InvoiceDTO = { ma_phieu_dat: Number(req.query.MaPhieuDat) };
    const result = await tableService.getInvoiceByBooking(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy hóa đơn từ phiếu đặt' });
  }
};

export const addDishToBooking = async (req: Request, res: Response) => {
  try {
    const dto: AddDishToBookingDTO = {
      ma_phieu_dat: Number(req.body.ma_phieu_dat),
      ma_mon: Number(req.body.ma_mon),
      so_luong: Number(req.body.so_luong)
    };
    const result = await tableService.addDishToBooking(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi thêm món ăn vào phiếu đặt' });
  }
};

export const checkMemberCard = async (req: Request, res: Response) => {
  try {
    const dto: InvoiceDTO = { ma_phieu_dat: Number(req.query.MaPhieuDat) };
    const result = await tableService.checkMemberCard(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi kiểm tra thẻ thành viên' });
  }
};

export const payment = async (req: Request, res: Response) => {
  try {
    const dto: PaymentDTO = {
      ma_hoa_don: Number(req.body.ma_hoa_don),
      sdt_kh_thanh_toan: String(req.body.sdt_kh_thanh_toan),
      diem_su_dung: Number(req.body.diem_su_dung),
      ma_ban: Number(req.body.ma_ban)
    };
    const result = await tableService.payment(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi thanh toán' });
  }
};

export const feedback = async (req: Request, res: Response) => {
  try {
    const dto: FeedbackDTO = {
      diem_phuc_vu: Number(req.body.diem_phuc_vu),
      diem_vi_tri: Number(req.body.diem_vi_tri),
      diem_mon_an: Number(req.body.diem_mon_an),
      diem_khong_gian: Number(req.body.diem_khong_gian),
      binh_luan: String(req.body.binh_luan),
      ma_hoa_don: Number(req.body.ma_hoa_don)
    };
    const result = await tableService.feedback(dto);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi đánh giá dịch vụ' });
  }
};

export const getAvailableTablesOnline = async (req: Request, res: Response) => {
  try {
    const { menuBranchId, people, nextDate } = req.query;
    const result = await tableService.getAvailableTablesOnline(Number(menuBranchId), Number(people), String(nextDate));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách bàn online' });
  }
};
