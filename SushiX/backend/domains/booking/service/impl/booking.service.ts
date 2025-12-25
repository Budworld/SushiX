import { IBookingService } from '../IBookingService';
import { IBookingRepository } from '../../repository/IBookingRepository';
import { BookTableOfflineRequest, AddDishToBookingRequest } from '../../dto/booking.request.dto';
import { BookTableOfflineResponse, AddDishToBookingResponse } from '../../dto/booking.response.dto';
import { BookingEntity } from '../../entity/booking.entity';

export class BookingService implements IBookingService {
  constructor(private bookingRepository: IBookingRepository) {}

  async bookTableOffline(dto: BookTableOfflineRequest): Promise<BookTableOfflineResponse> {
    return this.bookingRepository.bookTableOffline(dto);
  }

  async getBookingDetail(MaPhieuDat: number): Promise<BookingEntity[]> {
    return this.bookingRepository.getBookingDetail(MaPhieuDat);
  }

  async addDishToBooking(dto: AddDishToBookingRequest): Promise<AddDishToBookingResponse> {
    return this.bookingRepository.addDishToBooking(dto);
  }
}
