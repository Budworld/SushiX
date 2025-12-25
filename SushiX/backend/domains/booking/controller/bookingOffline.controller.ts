import { Request, Response } from 'express';
import { BookingService } from '../service/impl/booking.service';
import { BookingRepository } from '../repository/impl/booking.repository';

const bookingService = new BookingService(new BookingRepository());

export const bookTableOffline = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.bookTableOffline(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi đặt bàn offline' });
  }
};

export const getBookingDetail = async (req: Request, res: Response) => {
  try {
    const { MaPhieuDat } = req.query;
    const result = await bookingService.getBookingDetail(Number(MaPhieuDat));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy chi tiết booking' });
  }
};

export const addDishToBooking = async (req: Request, res: Response) => {
  try {
    const result = await bookingService.addDishToBooking(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi thêm món vào booking' });
  }
};
