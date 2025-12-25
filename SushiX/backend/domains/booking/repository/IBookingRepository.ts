import { BookingEntity } from '../entity/booking.entity';
import { BookTableOfflineRequest, AddDishToBookingRequest } from '../dto/booking.request.dto';
import { BookTableOfflineResponse, AddDishToBookingResponse } from '../dto/booking.response.dto';

export interface IBookingRepository {
  bookTableOffline(dto: BookTableOfflineRequest): Promise<BookTableOfflineResponse>;
  getBookingDetail(MaPhieuDat: number): Promise<BookingEntity[]>;
  addDishToBooking(dto: AddDishToBookingRequest): Promise<AddDishToBookingResponse>;
}
