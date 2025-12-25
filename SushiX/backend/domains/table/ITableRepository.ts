import { TableEntity } from './entity/table.entity';
import { BookingDTO, AddDishToBookingDTO, FeedbackDTO, PaymentDTO, InvoiceDTO } from './dto/table.extras.dto';

export interface ITableRepository {
  getTableInfo(eid: number, date: string): Promise<TableEntity[]>;
  createTable(dto: TableEntity): Promise<TableEntity>;
  updateTable(id: number, dto: TableEntity): Promise<TableEntity>;
  deleteTable(id: number): Promise<void>;
  getBookingDetail(MaPhieuDat: number): Promise<TableEntity[]>;
  bookTableOffline(dto: BookingDTO): Promise<any>;
  createInvoiceOffline(dto: InvoiceDTO): Promise<any>;
  getInvoiceByBooking(dto: InvoiceDTO): Promise<any>;
  addDishToBooking(dto: AddDishToBookingDTO): Promise<any>;
  checkMemberCard(dto: InvoiceDTO): Promise<any>;
  payment(dto: PaymentDTO): Promise<any>;
  feedback(dto: FeedbackDTO): Promise<any>;
  getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableEntity[]>;
}
