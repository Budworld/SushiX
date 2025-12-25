import { TableEntity } from '../entity/table.entity';

export interface ITableRepository {
  getTableInfo(eid: number, date: string): Promise<TableEntity[]>;
  createTable(dto: TableEntity): Promise<TableEntity>;
  updateTable(id: number, dto: TableEntity): Promise<TableEntity>;
  deleteTable(id: number): Promise<void>;
  getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableEntity[]>;
}
