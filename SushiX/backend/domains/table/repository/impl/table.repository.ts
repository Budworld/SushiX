import { sql, poolPromise } from '../../../../db';
import { TableEntity } from '../../entity/table.entity';
import { ITableRepository } from '../ITableRepository';

export class TableRepository implements ITableRepository {
  async getTableInfo(eid: number, date: string): Promise<TableEntity[]> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('EID', sql.Int, eid)
      .input('Ngay', sql.Date, date)
      .execute('sp_UpdateBanAnTrangThai');
    return result.recordset as TableEntity[];
  }

  async createTable(dto: TableEntity): Promise<TableEntity> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('TEN_BAN', sql.NVarChar, dto.TEN_BAN)
      .input('TRANG_THAI', sql.NVarChar, dto.TRANG_THAI)
      .execute('sp_CreateTable');
    return result.recordset[0] as TableEntity;
  }

  async updateTable(id: number, dto: TableEntity): Promise<TableEntity> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MA_BAN', sql.Int, id)
      .input('TEN_BAN', sql.NVarChar, dto.TEN_BAN)
      .input('TRANG_THAI', sql.NVarChar, dto.TRANG_THAI)
      .execute('sp_UpdateTable');
    return result.recordset[0] as TableEntity;
  }

  async deleteTable(id: number): Promise<void> {
    const pool = await poolPromise;
    await pool.request()
      .input('MA_BAN', sql.Int, id)
      .execute('sp_DeleteTable');
  }

  async getAvailableTablesOnline(menuBranchId: number, people: number, nextDate: string): Promise<TableEntity[]> {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MenuBranchId', sql.Int, menuBranchId)
      .input('People', sql.Int, people)
      .input('NextDate', sql.Date, nextDate)
      .execute('sp_GetAvailableTablesOnline');
    return result.recordset as TableEntity[];
  }
}
