import { Request, Response } from 'express';
import { ITableService } from '../service/ITableService';
import { TableService } from '../service/impl/table.service';
import { TableRepository } from '../repository/impl/table.repository';
import { TableDTO } from '../dto/table.dto';

const tableService: ITableService = new TableService(new TableRepository());

export const getTableInfo = async (req: Request, res: Response) => {
  try {
    const { eid, date } = req.query;
    const result: TableDTO[] = await tableService.getTableInfo(Number(eid), String(date));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách bàn' });
  }
};

// ...existing code...

export const getAvailableTablesOnline = async (req: Request, res: Response) => {
  try {
    const { menuBranchId, people, nextDate } = req.query;
    const result = await tableService.getAvailableTablesOnline(Number(menuBranchId), Number(people), String(nextDate));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách bàn online' });
  }
};
