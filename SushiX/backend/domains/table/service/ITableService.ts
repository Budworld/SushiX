import { TableDTO } from '../dto/table.dto';

export interface ITableService {
  getTableInfo(eid: number, date: string): Promise<TableDTO[]>;
  createTable(dto: TableDTO): Promise<TableDTO>;
  updateTable(id: number, dto: TableDTO): Promise<TableDTO>;
  deleteTable(id: number): Promise<void>;
  getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableDTO[]>;
}
