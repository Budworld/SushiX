import { IBookingOnlineRepository } from '../../repository/IBookingOnlineRepository';
import { BookingOnlineRepository } from '../../repository/impl/bookingOnline.repository';
import { IBookingOnlineService } from '../IBookingOnlineService';
import { BookingOnlineRequestDTO } from '../../dto/bookingOnline.request.dto';

export class BookingOnlineService implements IBookingOnlineService {
  private bookingOnlineRepository: IBookingOnlineRepository;
  constructor(bookingOnlineRepository?: IBookingOnlineRepository) {
    this.bookingOnlineRepository = bookingOnlineRepository || new BookingOnlineRepository();
  }

  async submitBookingOnline(data: BookingOnlineRequestDTO): Promise<any> {
    return this.bookingOnlineRepository.submitBookingOnline(data);
  }

  async addDishToBooking(dto: import('../../dto/booking.request.dto').AddDishToBookingRequest): Promise<any> {
    return this.bookingOnlineRepository.addDishToBooking(dto);
  }
}
