import { BookTableOfflineRequest, AddDishToBookingRequest } from '../dto/booking.request.dto';
import { BookTableOfflineResponse, AddDishToBookingResponse } from '../dto/booking.response.dto';
import { BookingEntity } from '../entity/booking.entity';

export interface IBookingService {
  bookTableOffline(dto: BookTableOfflineRequest): Promise<BookTableOfflineResponse>;
  getBookingDetail(MaPhieuDat: number): Promise<BookingEntity[]>;
  addDishToBooking(dto: AddDishToBookingRequest): Promise<AddDishToBookingResponse>;
}
