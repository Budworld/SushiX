import { TableDTO } from './dto/table.dto';
import { BookingDTO, AddDishToBookingDTO, FeedbackDTO, PaymentDTO, InvoiceDTO } from './dto/table.extras.dto';

export interface ITableService {
  getTableInfo(eid: number, date: string): Promise<TableDTO[]>;
  createTable(dto: TableDTO): Promise<TableDTO>;
  updateTable(id: number, dto: TableDTO): Promise<TableDTO>;
  deleteTable(id: number): Promise<void>;
  getBookingDetail(MaPhieuDat: number): Promise<TableDTO[]>;
  bookTableOffline(dto: BookingDTO): Promise<any>;
  createInvoiceOffline(dto: InvoiceDTO): Promise<any>;
  getInvoiceByBooking(dto: InvoiceDTO): Promise<any>;
  addDishToBooking(dto: AddDishToBookingDTO): Promise<any>;
  checkMemberCard(dto: InvoiceDTO): Promise<any>;
  payment(dto: PaymentDTO): Promise<any>;
  feedback(dto: FeedbackDTO): Promise<any>;
  getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableDTO[]>;
}
