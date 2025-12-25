import { Request, Response } from 'express';
import { BookingOnlineService } from '../service/impl/bookingOnline.service';
import { BookingOnlineRepository } from '../repository/impl/bookingOnline.repository';

const bookingOnlineService = new BookingOnlineService(new BookingOnlineRepository());


export const submitBookingOnline = async (req: Request, res: Response) => {
  try {
    const result = await bookingOnlineService.submitBookingOnline(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi booking online' });
  }
};

export const addDishToBookingOnline = async (req: Request, res: Response) => {
  try {
    const result = await bookingOnlineService.addDishToBooking(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi thêm món vào booking online' });
  }
};
