import { TableDTO } from '../dto/table.dto';
import { BookingDTO, AddDishToBookingDTO, FeedbackDTO, PaymentDTO, InvoiceDTO } from '../dto/table.extras.dto';
import { TableEntity } from '../entity/table.entity';
import { ITableRepository } from '../ITableRepository';
import { ITableService } from '../ITableService';

export class TableService implements ITableService {
  private tableRepository: ITableRepository;
  constructor(tableRepository: ITableRepository) {
    this.tableRepository = tableRepository;
  }
  async getTableInfo(eid: number, date: string): Promise<TableDTO[]> {
    const entities: TableEntity[] = await this.tableRepository.getTableInfo(eid, date);
    return entities.map(e => ({
      MA_CHI_NHANH: e.MA_CHI_NHANH,
      MA_BAN: e.MA_BAN,
      TEN_BAN: e.TEN_BAN,
      SO_LUONG: e.SO_LUONG,
      TRANG_THAI: e.TRANG_THAI
    }));
  }
  async createTable(dto: TableDTO): Promise<TableDTO> {
    const entity = await this.tableRepository.createTable(dto);
    return {
      MA_CHI_NHANH: entity.MA_CHI_NHANH,
      MA_BAN: entity.MA_BAN,
      TEN_BAN: entity.TEN_BAN,
      SO_LUONG: entity.SO_LUONG,
      TRANG_THAI: entity.TRANG_THAI
    };
  }
  async updateTable(id: number, dto: TableDTO): Promise<TableDTO> {
    const entity = await this.tableRepository.updateTable(id, dto);
    return {
      MA_CHI_NHANH: entity.MA_CHI_NHANH,
      MA_BAN: entity.MA_BAN,
      TEN_BAN: entity.TEN_BAN,
      SO_LUONG: entity.SO_LUONG,
      TRANG_THAI: entity.TRANG_THAI
    };
  }
  async deleteTable(id: number): Promise<void> {
    await this.tableRepository.deleteTable(id);
  }
  async getBookingDetail(MaPhieuDat: number): Promise<TableDTO[]> {
    const entities: TableEntity[] = await this.tableRepository.getBookingDetail(MaPhieuDat);
    return entities.map(e => ({
      MA_CHI_NHANH: e.MA_CHI_NHANH,
      MA_BAN: e.MA_BAN,
      TEN_BAN: e.TEN_BAN,
      SO_LUONG: e.SO_LUONG,
      TRANG_THAI: e.TRANG_THAI
    }));
  }
  async bookTableOffline(dto: BookingDTO): Promise<any> {
    return this.tableRepository.bookTableOffline(dto);
  }
  async createInvoiceOffline(dto: InvoiceDTO): Promise<any> {
    return this.tableRepository.createInvoiceOffline(dto);
  }
  async getInvoiceByBooking(dto: InvoiceDTO): Promise<any> {
    return this.tableRepository.getInvoiceByBooking(dto);
  }
  async addDishToBooking(dto: AddDishToBookingDTO): Promise<any> {
    return this.tableRepository.addDishToBooking(dto);
  }
  async checkMemberCard(dto: InvoiceDTO): Promise<any> {
    return this.tableRepository.checkMemberCard(dto);
  }
  async payment(dto: PaymentDTO): Promise<any> {
    return this.tableRepository.payment(dto);
  }
  async feedback(dto: FeedbackDTO): Promise<any> {
    return this.tableRepository.feedback(dto);
  }
  async getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableDTO[]> {
    const entities: TableEntity[] = await this.tableRepository.getAvailableTablesOnline(menuBranchId, people, nextDate);
    return entities.map(e => ({
      MA_CHI_NHANH: e.MA_CHI_NHANH,
      MA_BAN: e.MA_BAN,
      TEN_BAN: e.TEN_BAN,
      SO_LUONG: e.SO_LUONG,
      TRANG_THAI: e.TRANG_THAI
    }));
  }
}
