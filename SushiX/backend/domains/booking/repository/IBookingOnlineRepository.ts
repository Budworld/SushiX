import { BookingOnlineRequestDTO } from '../dto/bookingOnline.request.dto';
import { AddDishToBookingRequest } from '../dto/booking.request.dto';

export interface IBookingOnlineRepository {
  submitBookingOnline(data: BookingOnlineRequestDTO): Promise<any>;
  addDishToBooking(dto: AddDishToBookingRequest): Promise<any>;
}
