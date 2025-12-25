export interface BookTableOfflineRequest {
  ma_chi_nhanh: number;
  eid: number;
  sdt_kh: string;
  ten_kh: string;
  ma_ban: number;
}

export interface AddDishToBookingRequest {
  ma_phieu_dat: number;
  ma_mon: number;
  so_luong: number;
}
