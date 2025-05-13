CREATE DATABASE SUSHIX;
use sushix

CREATE TABLE THUC_DON(
MA_THUC_DON INT PRIMARY KEY,
TEN_THUC_DON nvarchar(40),
KHU_VUC nvarchar(20)
);

CREATE TABLE MON_AN(
DID INT PRIMARY KEY,
TEN_MON_AN NVARCHAR(40),
GIA INT
);

CREATE TABLE CHI_TIET_THUC_DON(
DID INT,
MA_THUC_DON int,
MUC nvarchar(20),
PRIMARY KEY(DID, MA_THUC_DON),
FOREIGN KEY(DID) REFERENCES MON_AN(DID),
FOREIGN KEY(MA_THUC_DON) REFERENCES THUC_DON(MA_THUC_DON)
);

CREATE TABLE CHI_NHANH(
MA_CHI_NHANH INT PRIMARY KEY,
TEN_CHI_NHANH nvarchar(40) UNIQUE,
DIA_CHI nvarchar(100),
THOI_GIAN_MO_CUA TIME,
THOI_GIAN_DONG_CUA TIME,
SDT_CN char(10),
CO_BAI_XE_MAY tinyint,
CO_BAI_XE_HOI tinyint,
MA_THUC_DON int,
EID INT,
FOREIGN KEY (MA_THUC_DON) REFERENCES THUC_DON(MA_THUC_DON)
);

CREATE TABLE CHI_TIET_PHUC_VU(
MA_CHI_NHANH INT,
DID INT,
TRANG_THAI_PHUC_VU INT,
CO_GIAO_HANG TINYINT,
SO_LUONG_BAN INT,
PRIMARY KEY (MA_CHI_NHANH, DID),
FOREIGN KEY (MA_CHI_NHANH) REFERENCES CHI_NHANH(MA_CHI_NHANH),
FOREIGN KEY (DID) REFERENCES Mon_an(DID)
);

CREATE TABLE BO_PHAN(
MA_BO_PHAN int PRIMARY KEY,
TEN_BO_PHAN nvarchar(20) UNIQUE,
LUONG INT,
);

CREATE TABLE NHAN_VIEN(
EID INT PRIMARY KEY,
HO_TEN nvarchar(40),
NGAY_SINH DATETIME,
GIOI_TINH INT,
SDT_NV char(10),
DIA_CHI nvarchar(100),
NGAY_VAO_LAM DATE,
MA_CHI_NHANH INT,
MA_BO_PHAN int,
FOREIGN KEY(MA_CHI_NHANH) REFERENCES CHI_NHANH(MA_CHI_NHANH),
FOREIGN KEY(MA_BO_PHAN) REFERENCES BO_PHAN(MA_BO_PHAN)
);

ALTER TABLE CHI_NHANH
ADD CONSTRAINT FK_QUAN_LY FOREIGN KEY(EID) REFERENCES NHAN_VIEN(EID);

CREATE TABLE LICH_SU_LAM_VIEC(
MA_CHI_NHANH INT,
MA_BO_PHAN int,
EID INT,
NGAY_BAT_DAU DATETIME,
NGAY_KET_THUC DATETIME,
PRIMARY KEY(MA_CHI_NHANH, EID, NGAY_BAT_DAU),
FOREIGN KEY(MA_CHI_NHANH) REFERENCES CHI_NHANH(MA_CHI_NHANH),
FOREIGN KEY(MA_BO_PHAN) REFERENCES BO_PHAN(MA_BO_PHAN),
FOREIGN KEY(EID) REFERENCES NHAN_VIEN(EID)
);

CREATE TABLE PHIEU_DAT(
MA_PHIEU_DAT INT PRIMARY KEY,
NGAY_LAP DATETIME,
LOAI_PHIEU int,
MA_CHI_NHANH INT,
EID INT,
SDT_KH char(10),
FOREIGN KEY(MA_CHI_NHANH) REFERENCES CHI_NHANH(MA_CHI_NHANH),
FOREIGN KEY(EID) REFERENCES NHAN_VIEN(EID)
)

CREATE TABLE DAT_TAI_CHO(
MA_PHIEU_DAT INT PRIMARY KEY,
MA_BAN int,
FOREIGN KEY(MA_PHIEU_DAT) REFERENCES PHIEU_DAT(MA_PHIEU_DAT)
)

CREATE TABLE DAT_BAN_ONLINE(
MA_PHIEU_DAT INT PRIMARY KEY,
MA_BAN int,
SO_LUONG_KHACH int,
NGAY_DAT DATETIME,
GIO_DEN TIME,
GHI_CHU nvarchar(100),
FOREIGN KEY(MA_PHIEU_DAT) REFERENCES PHIEU_DAT(MA_PHIEU_DAT),
);

CREATE TABLE GIAO_HANG_TAN_NOI(
MA_PHIEU_DAT INT PRIMARY KEY,
DIA_CHI_GIAO nvarchar(100),
NGAY_DAT DATETIME,
GIO_GIAO TIME,
GHI_CHU nvarchar(100),
FOREIGN KEY(MA_PHIEU_DAT) REFERENCES PHIEU_DAT(MA_PHIEU_DAT)
)

CREATE TABLE CHI_TIET_PHIEU_DAT(
MA_PHIEU_DAT INT,
DID INT,
SO_LUONG int,
PRIMARY KEY(MA_PHIEU_DAT, DID),
FOREIGN KEY(MA_PHIEU_DAT) REFERENCES PHIEU_DAT(MA_PHIEU_DAT),
FOREIGN KEY(DID) REFERENCES MON_AN(DID)
)

CREATE TABLE KHACH_HANG(
SDT_KH char(10) PRIMARY KEY,
HO_TEN nvarchar(40),
)

CREATE TABLE THE_THANH_VIEN(
CID INT PRIMARY KEY,
CCCD char(12),
GIOI_TINH INT,
NGAY_LAP DATETIME,
NGAY_LAM_MOI DATETIME,
EID int,
SDT_KH CHAR(10),
FOREIGN KEY(SDT_KH) REFERENCES KHACH_HANG(SDT_KH),
FOREIGN KEY(EID) REFERENCES NHAN_VIEN(EID)
);

CREATE TABLE CHI_TIET_TICH_DIEM(
CID INT PRIMARY KEY,
DIEM float,
TICH_LUY_1_NAM float,
LOAI_THE NVARCHAR(10),
);

CREATE TABLE LICH_SU_BIEN_DOI(
CID INT,
THOI_GIAN DATETIME,
LOAI_THE NVARCHAR(10),
TICH_LUY_1_NAM Float,
PRIMARY KEY(CID, THOI_GIAN),
FOREIGN KEY(CID) REFERENCES THE_THANH_VIEN(CID)
);

CREATE TABLE DAT_ONLINE(
MA_PHIEU_DAT INT,
THOI_DIEM_TRUY_CAP datetime,
THOI_GIAN_TRUY_CAP float,
PRIMARY KEY(MA_PHIEU_DAT),
FOREIGN KEY(MA_PHIEU_DAT) REFERENCES PHIEU_DAT(MA_PHIEU_DAT),
);

CREATE TABLE HOA_DON(
MA_HOA_DON INT PRIMARY KEY,
MA_PHIEU_DAT INT,
EID INT,
SDT_KH CHAR(10),
FOREIGN KEY (EID) REFERENCES NHAN_VIEN(EID),
FOREIGN KEY(MA_PHIEU_DAT) REFERENCES PHIEU_DAT(MA_PHIEU_DAT)
);

CREATE TABLE CHI_TIET_DON_GIA(
MA_HOA_DON INT PRIMARY KEY,
TONG_TIEN float,
SO_TIEN_DUOC_GIAM floaT,
);

CREATE TABLE PHIEU_DANH_GIA(
MA_PHIEU INT PRIMARY KEY,
DIEM_PHUC_VU float CHECK (DIEM_PHUC_VU >= 0 AND DIEM_PHUC_VU <= 5),
DIEM_VI_TRI float CHECK (DIEM_VI_TRI >= 0 AND DIEM_VI_TRI <= 5),
DIEM_MON_AN float CHECK (DIEM_MON_AN >= 0 AND DIEM_MON_AN <= 5),
DIEM_KHONG_GIAN float CHECK (DIEM_KHONG_GIAN >= 0 AND DIEM_KHONG_GIAN <= 5),
BINH_LUAN nvarchar(100),
MA_HOA_DON INT,
FOREIGN KEY(MA_HOA_DON) REFERENCES HOA_DON(MA_HOA_DON)
);


go
create proc sp_them_mon_an_vao_phieu
@ma_phieu_dat int,
@did int,
@so_luong int
-- return int chi viec them mon an co thanh cong khong
AS
BEGIN
	declare @phieu_dat_co_san int , @ma_chi_nhanh int

	SELECT @ma_chi_nhanh = pd.MA_CHI_NHANH
	FROM PHIEU_DAT pd 
	WHERE pd.MA_PHIEU_DAT = @ma_phieu_dat

	select @phieu_dat_co_san = count(ct.ma_phieu_dat)
	from CHI_TIET_PHIEU_DAT ct 
	join PHIEU_DAT pd on pd.MA_PHIEU_DAT = ct.MA_PHIEU_DAT
	where ct.MA_PHIEU_DAT = @ma_phieu_dat and ct.did = @did and pd.LOAI_PHIEU != 2

	if @phieu_dat_co_san > 0
		BEGIN
			IF EXISTS( SELECT *
					FROM CHI_TIET_PHUC_VU CTPV
					JOIN PHIEU_DAT PD ON PD.MA_PHIEU_DAT = @ma_phieu_dat
					WHERE CTPV.DID = @did AND CTPV.SO_LUONG_BAN >= @so_luong AND CTPV.MA_CHI_NHANH =PD.MA_CHI_NHANH )
			update CHI_TIET_PHIEU_DAT
			SET SO_LUONG = SO_LUONG + @so_luong
			WHERE DID = @did AND MA_PHIEU_DAT = @ma_phieu_dat

			update CHI_TIET_PHUC_VU
			SET SO_LUONG_BAN = SO_LUONG_BAN - @so_luong
			WHERE DID = @did AND MA_CHI_NHANH = @ma_chi_nhanh

			return 1
		END
		
	declare @mon_khong_ho_tro int, @mon_khong_co_san int, @phieu_giao_hang_tu_xa int, @chi_nhanh int
	select @phieu_giao_hang_tu_xa = p.LOAI_PHIEU, @chi_nhanh = p.MA_CHI_NHANH from PHIEU_DAT p where p.MA_PHIEU_DAT = @ma_phieu_dat
	select @mon_khong_co_san = ct.TRANG_THAI_PHUC_VU, @mon_khong_ho_tro = ct.CO_GIAO_HANG from CHI_TIET_PHUC_VU  ct where ct.MA_CHI_NHANH = @chi_nhanh and ct.DID = @did
	if @mon_khong_co_san = 0
		return 0
	else if @phieu_giao_hang_tu_xa = 2 and @mon_khong_ho_tro = 0
		return 0
	insert into CHI_TIET_PHIEU_DAT values (@ma_phieu_dat, @did, @so_luong)

	update CHI_TIET_PHUC_VU
	SET SO_LUONG_BAN = SO_LUONG_BAN - @so_luong
	WHERE DID = @did AND MA_CHI_NHANH = @ma_chi_nhanh

	return 1
end
go

drop proc sp_tao_hoa_don
go
create proc sp_tao_hoa_don
@ma_phieu_dat int
-- return int chi viec tao moi hoa don co thanh cong khong
as
begin
	declare @phieu_dat_co_san int
	select @phieu_dat_co_san = count(p.ma_phieu_dat) from PHIEU_DAT p where p.MA_PHIEU_DAT = @ma_phieu_dat AND p.TRANG_THAI = 1
	if @phieu_dat_co_san < 1
		return 0
	declare @ma_hoa_don int
	select @ma_hoa_don = ISNULL(MAX(MA_HOA_DON),0) + 1
	from HOA_DON

	declare @nhan_vien_lap int
	declare @sdt_kh char(10)
	select @nhan_vien_lap = p.EID, @sdt_kh = p.SDT_KH from PHIEU_DAT p where p.MA_PHIEU_DAT = @ma_phieu_dat AND p.TRANG_THAI = 1
	insert into HOA_DON (MA_HOA_DON, MA_PHIEU_DAT, EID, SDT_KH) values (@ma_hoa_don, @ma_phieu_dat, @nhan_vien_lap, @sdt_kh)
	return 1
end
go

go
create proc sp_tinh_tong_tien_hoa_don
@ma_hoa_don int,
@tong_tien float output
as
begin
	set @tong_tien = 0
    select @tong_tien = sum(m.GIA * c.SO_LUONG)
    from hoa_don h
    join CHI_TIET_PHIEU_DAT c on h.MA_PHIEU_DAT = c.MA_PHIEU_DAT
    join MON_AN m on m.DID = c.DID
    where h.MA_HOA_DON = @ma_hoa_don;

	print N'Tong tien:' +
end
go

drop proc sp_su_dung_diem_de_thanh_toan
go
create proc sp_su_dung_diem_de_thanh_toan
@ma_hoa_don int,
@sdt_kh_thanh_toan char(10),
@diem_su_dung float,
@tong_tien float output
as
begin
	declare @so_tien_giam float
	set @so_tien_giam = @diem_su_dung * 100000.0
	exec sp_tinh_tong_tien_hoa_don
		@ma_hoa_don = @ma_hoa_don, 
		@tong_tien = @tong_tien output

	set @tong_tien = @tong_tien - @so_tien_giam
	declare @cid int
	select @cid = c.cid from THE_THANH_VIEN t join CHI_TIET_TICH_DIEM c on t.CID = c.CID where t.sdt_kh = @sdt_kh_thanh_toan
	update CHI_TIET_TICH_DIEM set diem = diem - @diem_su_dung where @cid = cid
end
go

drop proc sp_finalize_hoa_don
go
create proc sp_finalize_hoa_don
@ma_hoa_don int,
@sdt_kh_thanh_toan char(10),
@diem_su_dung float,
@ma_ban int,
@KetQua int output
as
begin
	declare @so_tien_giam float	
	set @so_tien_giam = @diem_su_dung * 100000.0
	declare @tong_tien float
	exec sp_su_dung_diem_de_thanh_toan
		@ma_hoa_don = @ma_hoa_don, 
		@sdt_kh_thanh_toan = @sdt_kh_thanh_toan, 
		@diem_su_dung = @diem_su_dung, 
		@tong_tien = @tong_tien OUTPUT

	insert into CHI_TIET_DON_GIA values (@ma_hoa_don, @tong_tien, @so_tien_giam)
	UPDATE HOA_DON
	SET NGAY_THANH_TOAN = GETDATE()
	WHERE MA_HOA_DON = @ma_hoa_don

	DECLARE @MaChiNhanh INT
	
	SELECT @MaChiNhanh = PD.MA_CHI_NHANH
	FROM PHIEU_DAT PD
	JOIN HOA_DON HD ON HD.MA_PHIEU_DAT = PD.MA_PHIEU_DAT
	WHERE MA_HOA_DON = @ma_hoa_don

	UPDATE BAN_AN
	SET TRANG_THAI = 0
	WHERE MA_CHI_NHANH = @MaChiNhanh
	AND MA_BAN = @ma_ban
	
	UPDATE PHIEU_DAT
	SET TRANG_THAI = 0
	WHERE MA_PHIEU_DAT IN (SELECT PD.MA_PHIEU_DAT
							FROM PHIEU_DAT PD
							JOIN HOA_DON HD ON HD.MA_PHIEU_DAT = PD.MA_PHIEU_DAT
							WHERE MA_HOA_DON = @ma_hoa_don )

	IF EXISTS (SELECT SDT_KH 
				FROM THE_THANH_VIEN 
				WHERE SDT_KH = @sdt_kh_thanh_toan)
		BEGIN
			EXEC sp_cap_nhat_diem 
				@ma_hoa_don = @ma_hoa_don

			DECLARE @cid INT

			SELECT @cid = CID
			FROM THE_THANH_VIEN
			WHERE SDT_KH = @sdt_kh_thanh_toan

			EXEC sp_cap_nhat_hang
				@cid = @cid
		END
	SET @KetQua = 1;

	
end
go

declare @ma_hoa_don int = 15;
declare @sdt_kh_thanh_toan char(10) = '0909797999'
declare @diem_su_dung float = 0
declare @ma_ban int = 16;
declare @KetQua int;
exec sp_finalize_hoa_don @ma_hoa_don, @sdt_kh_thanh_toan, @diem_su_dung, @ma_ban, @KetQua 

go
create proc sp_cap_nhat_so_luong_ban
@ma_phieu_dat int
as
begin
	declare @chi_nhanh int
	select @chi_nhanh = p.MA_CHI_NHANH from PHIEU_DAT p where p.MA_PHIEU_DAT = @ma_phieu_dat
	declare c cursor for (
	select did, so_luong from CHI_TIET_PHIEU_DAT ct where ct.MA_PHIEU_DAT = @ma_phieu_dat
	)
	declare @did int, @so_luong int
	open c
	fetch next from c into @did, @so_luong
	while (@@FETCH_STATUS = 0)
	begin
		update CHI_TIET_PHUC_VU set SO_LUONG_BAN = SO_LUONG_BAN + @so_luong where MA_CHI_NHANH = @chi_nhanh and did = @did
		fetch next from c into @did, @so_luong
	end
	close c
	deallocate c
end
go

drop proc sp_cap_nhat_diem
go
create proc sp_cap_nhat_diem
@ma_hoa_don int
as
begin
	declare @diem float, @tong_tien float, @cid int

	select @diem = ct.DIEM, @cid = t.cid, @tong_tien = ctdg.TONG_TIEN
	from hoa_don h 
	join THE_THANH_VIEN t on t.SDT_KH = h.SDT_KH 
	join CHI_TIET_TICH_DIEM ct on ct.cid = t.CID 
	join CHI_TIET_DON_GIA ctdg on ctdg.MA_HOA_DON = h.MA_HOA_DON 
	where h.ma_hoa_don = @ma_hoa_don

	update CHI_TIET_TICH_DIEM set diem = @diem + @tong_tien * 1.0 / 100000.0 where cid = @cid
	update CHI_TIET_TICH_DIEM set TICH_LUY_1_NAM = TICH_LUY_1_NAM + @tong_tien where cid = @cid
end
go

go
create proc sp_cap_nhat_hang
@cid int
as
begin
	declare @tich_luy float, @loai_the_cu int, @loai_the_moi int
	select @tich_luy = c.TICH_LUY_1_NAM, @loai_the_cu = c.LOAI_THE from CHI_TIET_TICH_DIEM c where c.cid = @cid

	set @loai_the_moi = @loai_the_cu;
	if @loai_the_cu = 2 
		return 0;
	if @tich_luy >= 10000000 and @loai_the_cu = 1
		set @loai_the_moi = 2
	else if @tich_luy >= 5000000 and @loai_the_cu = 0
		set @loai_the_moi = 1

	if(@loai_the_moi = @loai_the_cu) 
		return 0;

	insert into LICH_SU_BIEN_DOI values (@cid, getdate(), @loai_the_moi, @tich_luy)
	update CHI_TIET_TICH_DIEM set LOAI_THE = @loai_the_moi, TICH_LUY_1_NAM = 0 where cid = @cid
	update THE_THANH_VIEN set NGAY_LAM_MOI = getdate() where CID = @cid ;
	
	return 1;
end
go

go
create proc sp_xoa_mon_an_ra_phieu
@ma_phieu_dat int,
@did int,
@so_luong int
-- return int chi viec them mon an co thanh cong khong
AS
BEGIN
	declare @did_co_san int
	select @did_co_san = count(m.did) from mon_an m where m.DID = @did
	if @did_co_san > 0
		return 1
	declare @phieu_dat_co_san int
	select @phieu_dat_co_san = count(ct.ma_phieu_dat) from CHI_TIET_PHIEU_DAT ct where ct.MA_PHIEU_DAT = @ma_phieu_dat and ct.DID = @did_co_san
	if @phieu_dat_co_san < 1
		return 1
	delete from CHI_TIET_PHIEU_DAT where MA_PHIEU_DAT = @ma_phieu_dat and did = @did
	return 0
end
go

go
create proc sp_them_danh_gia_dich_vu
@diem_phuc_vu float,
@diem_vi_tri float,
@diem_mon_an float,
@diem_khong_gian float,
@binh_luan nvarchar(100),
@ma_hoa_don int
-- return int chi viec them co thanh cong hay khong
as
begin
	declare @phieu_danh_gia_co_san int
	select @phieu_danh_gia_co_san = count(p.ma_phieu) from PHIEU_DANH_GIA p where p.MA_HOA_DON = @ma_hoa_don
	if @phieu_danh_gia_co_san > 0
		return 0
	declare @ma_phieu int
	select @ma_phieu = ISNULL(MAX(p.MA_PHIEU),0) + 1
	from PHIEU_DANH_GIA p
	
	if @diem_phuc_vu > 5 or @diem_phuc_vu < 0 or @diem_vi_tri > 5 or @diem_vi_tri < 0
	or @diem_mon_an > 5 or @diem_mon_an < 0 or @diem_khong_gian > 5 or @diem_khong_gian < 0
		return 0
	insert into PHIEU_DANH_GIA values (@ma_phieu, @diem_phuc_vu, @diem_vi_tri, @diem_mon_an, @diem_khong_gian, @binh_luan, @ma_hoa_don)
	return 1
end
go
------------------------
DROP PROCEDURE sp_tao_phieu_dat_mon_tai_cho
go
create proc sp_tao_phieu_dat_mon_tai_cho
@ma_chi_nhanh int,
@eid int,
@sdt_kh char(10),
@ten_khach_hang nvarchar(40),
@ma_ban int,
@ma_phieu_dat int OUTPUT
as
begin

	SELECT @ma_phieu_dat = ISNULL(MAX(MA_PHIEU_DAT), 0) + 1
    FROM PHIEU_DAT

	insert into PHIEU_DAT(MA_PHIEU_DAT, NGAY_LAP,LOAI_PHIEU,MA_CHI_NHANH,EID,SDT_KH)
	values (@ma_phieu_dat, getdate(), 0, @ma_chi_nhanh, @eid, @sdt_kh)

	insert into DAT_TAI_CHO values (@ma_phieu_dat, @ma_ban)

	if NOT EXISTS ( SELECT *
					FROM KHACH_HANG
					WHERE SDT_KH = @sdt_kh)
					
					INSERT INTO KHACH_HANG (SDT_KH,HO_TEN)
					VALUES (@sdt_kh, @ten_khach_hang)

	return @ma_phieu_dat

end;
go

drop proc sp_tao_phieu_dat_web
go
create proc sp_tao_phieu_dat_web
@ma_chi_nhanh int,
@sdt_kh char(10),
@ma_ban int,
@so_luong_khach int,
@ngay_dat date,
@gio_den time,
@ghi_chu nvarchar(100),
@ma_phieu_dat int output
as
begin
	
	select @ma_phieu_dat = ISNULL(MAX(p.MA_PHIEU_DAT),0) + 1
	from PHIEU_DAT p
	
	insert into PHIEU_DAT (MA_PHIEU_DAT,NGAY_LAP,LOAI_PHIEU,MA_CHI_NHANH,EID,SDT_KH)
	values (@ma_phieu_dat, getdate(), 1, @ma_chi_nhanh,null, @sdt_kh)

	insert into DAT_BAN_ONLINE values (@ma_phieu_dat, @ma_ban, @so_luong_khach, @ngay_dat, @gio_den, @ghi_chu)
	--insert into DAT_ONLINE values (@ma_phieu_dat, @ngay_dat, null)
	return @ma_phieu_dat
end
go

-- create proc sp_giao_hang_tu_xa
drop proc sp_giao_hang_tu_xa
go
create proc sp_giao_hang_tu_xa
@ma_chi_nhanh int,
@sdt_kh char(10),
@dia_chi nvarchar(100),
@ngay_giao_hang date,
@gio_giao_hang time,
@ghi_chu nvarchar(100),
@ma_phieu_dat int output
as
begin
	select @ma_phieu_dat = ISNULL(MAX(MA_PHIEU_DAT),0) + 1
	from PHIEU_DAT

	insert into PHIEU_DAT (MA_PHIEU_DAT,NGAY_LAP,LOAI_PHIEU,MA_CHI_NHANH,EID,SDT_KH)
	values (@ma_phieu_dat, getdate(), 2, @ma_chi_nhanh,null, @sdt_kh)

	insert into GIAO_HANG_TAN_NOI (MA_PHIEU_DAT,DIA_CHI_GIAO,NGAY_DAT,GIO_GIAO,GHI_CHU)
	values (@ma_phieu_dat, @dia_chi, @ngay_giao_hang,@gio_giao_hang, @ghi_chu)
	--insert into DAT_ONLINE values (@ma_phieu_dat, @ngay_dat, null)
	return @ma_phieu_dat
end
go