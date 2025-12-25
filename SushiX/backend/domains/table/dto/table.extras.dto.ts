export interface BookingDTO {
  ma_chi_nhanh: number;
  eid: number;
  sdt_kh: string;
  ten_kh: string;
  ma_ban: number;
}

export interface AddDishToBookingDTO {
  ma_phieu_dat: number;
  ma_mon: number;
  so_luong: number;
}

export interface FeedbackDTO {
  diem_phuc_vu: number;
  diem_vi_tri: number;
  diem_mon_an: number;
  diem_khong_gian: number;
  binh_luan: string;
  ma_hoa_don: number;
}

export interface PaymentDTO {
  ma_hoa_don: number;
  sdt_kh_thanh_toan: string;
  diem_su_dung: number;
  ma_ban: number;
}

export interface InvoiceDTO {
  ma_phieu_dat: number;
}
