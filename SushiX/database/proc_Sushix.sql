USE SuSHIX;
GO

DROP PROCEDURE sp_KiemTraKhachHang;
GO
CREATE PROCEDURE sp_KiemTraKhachHang
    @SDT_KH CHAR(10),         -- Số điện thoại cần kiểm tra
    @IsExists BIT OUTPUT,     -- OUTPUT: 1 nếu tồn tại, 0 nếu không tồn tại
    @HoTen NVARCHAR(40) OUTPUT -- OUTPUT: Họ tên khách hàng (nếu tồn tại)
AS
BEGIN
    BEGIN TRY
		
		BEGIN TRANSACTION;
        -- Kiểm tra khách hàng
        IF EXISTS (SELECT 1 FROM KHACH_HANG WHERE SDT_KH = @SDT_KH)
        BEGIN
            -- Khách hàng đã tồn tại
            SELECT @HoTen = HO_TEN FROM KHACH_HANG WHERE SDT_KH = @SDT_KH;
            SET @IsExists = 1;
        END
        ELSE
        BEGIN
            -- Khách hàng chưa tồn tại
            SET @HoTen = NULL;
            SET @IsExists = 0;
        END

		COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
		ROLLBACK TRANSACTION;
        -- Xử lý lỗi (nếu cần)
        SET @IsExists = NULL;
        SET @HoTen = NULL;
    END CATCH
END;
-------------------------------------------------

DECLARE @IsExists BIT, @HoTen NVARCHAR(40);

EXEC sp_KiemTraKhachHang 
    @SDT_KH = '0123456789', 
    @IsExists = @IsExists OUTPUT, 
    @HoTen = @HoTen OUTPUT;

-- Kiểm tra kết quả
IF @IsExists = 1
    PRINT N'Khách hàng đã tồn tại: ' + @HoTen;
ELSE
    PRINT N'Khách hàng chưa tồn tại.';

GO
--------------------------
DROP PROCEDURE sp_TaoKhachHang
GO
CREATE PROCEDURE sp_TaoKhachHang
	@SDT_KH char(10),
	@HoTen NVARCHAR(40),
	@KetQua INT OUTPUT
AS
	BEGIN
		BEGIN TRY
			BEGIN TRANSACTION;

			INSERT INTO KHACH_HANG(SDT_KH, HO_TEN)
			VALUES (@SDT_KH,@HoTen)

			SET @KetQua = 1;
			COMMIT TRANSACTION;
		END TRY
		BEGIN CATCH
			ROLLBACK TRANSACTION;
			THROW;
		END CATCH

	END;
--------------------------
DECLARE @KetQua INT;

EXEC sp_TaoKhachHang 
    @SDT_KH = '0123456987', 
    @HoTen = N'Nguyễn Văn A',
	@KetQua = @KetQua OUTPUT;
IF @KetQua = 1 
PRINT N'Khách hàng mới đã được tạo.';
ELSE
	PRINT N'Tạo khách hàng mới thất bại.';

GO
----------------------------
DROP PROCEDURE sp_TaoTheThanHVien
GO

CREATE PROCEDURE sp_TaoTheThanhVien
	@CCCD CHAR(12),
	@GioiTinh INT,
	@SDT_KH CHAR(10),
	@HoTen NVARCHAR(40),
	@EID INT,
	@KetQua INT OUTPUT
AS
BEGIN
	BEGIN TRY
		BEGIN TRANSACTION;	
	

		DECLARE @IsExists BIT;

		DECLARE @CID INT;
		SET @CID = ISNULL((SELECT MAX(CID) FROM THE_THANH_VIEN), 0) + 1;

		DECLARE @HoTenKH NVARCHAR(40);

		EXEC sp_KiemTraKhachHang @SDT_KH = @SDT_KH, @IsExists = @IsExists OUTPUT , @HoTen = @HoTenKH OUTPUT;

		IF @IsExists = 0
		BEGIN
			EXEC sp_TaoKhachHang @SDT_KH = @SDT_KH, @HoTen = @HoTen, @KetQua = @KetQua;
		END
		ELSE
		IF EXISTS (SELECT 1 
						FROM THE_THANH_VIEN
						WHERE SDT_KH = @SDT_KH)
			BEGIN
				PRINT N'Khách hàng đã tạo thẻ thành viên';
				SET @KetQua = 2;
			END
		ELSE
			BEGIN
				IF @HoTen <> @HoTenKH
				BEGIN
					UPDATE KHACH_HANG
					SET HO_TEN = @HoTen
					WHERE SDT_KH = @SDT_KH;
				END
			

				INSERT INTO THE_THANH_VIEN(CID,CCCD,GIOI_TINH,NGAY_LAP,NGAY_LAM_MOI,EID,SDT_KH)
				VALUES (@CID, @CCCD,@GioiTinh,GETDATE(),GETDATE(),@EID,@SDT_KH);

				INSERT INTO LICH_SU_BIEN_DOI(CID, THOI_GIAN,LOAI_THE,TICH_LUY_1_NAM)
				VALUES (@CID, GETDATE(), 0,0)

				INSERT INTO CHI_TIET_TICH_DIEM(CID,DIEM,TICH_LUY_1_NAM,LOAI_THE)
				VALUES(@CID,0,0, 0)

			SET @KetQua = 1;
			END
		COMMIT TRANSACTION;
	END TRY
	BEGIN CATCH
		ROLLBACK TRANSACTION;
		SET @KetQua = 0;
		THROW;
	END CATCH
END;
------------------------
DECLARE @KetQua1 INT;

EXEC sp_TaoTheThanhVien 
    @CCCD = '075204001',
    @GioiTinh = 0,
    @SDT_KH = '0123123122',
    @HoTen = N'Nguyễn Trung Thành',
    @EID = 1,
	@KetQua = @KetQua1 OUTPUT;

IF @KetQua1 = 0 
	PRINT N'Tạo thẻ thành viên thất bại';
ELSE 
	PRINT 
		N'Tạo thẻ thành viên thành công';

-------------------------------------------
DROP PROCEDURE sp_LayThongTinKhachHang
GO
CREATE PROCEDURE sp_LayThongTinKhachHang
    @SDT_KH CHAR(10) -- Tham số đầu vào
AS
BEGIN
    -- Bắt đầu khối lệnh
    SET NOCOUNT ON; -- Ngăn thông báo số hàng bị ảnh hưởng

    SELECT 
        KH.SDT_KH AS SoDienThoai,
        KH.HO_TEN AS HoTen,
        TT.CID AS MaTheThanhVien,
        LS.LOAI_THE AS LoaiThe,
        LS.TICH_LUY_1_NAM AS TichLuy1Nam,
		TT.GIOI_TINH AS GioiTinh,
		TT.CCCD AS CCCD
    FROM 
        KHACH_HANG KH
    LEFT JOIN 
        THE_THANH_VIEN TT
        ON KH.SDT_KH = TT.SDT_KH
	LEFT JOIN 
		LICH_SU_BIEN_DOI LS ON LS.CID = TT.CID
    WHERE 
        KH.SDT_KH = @SDT_KH;

END;
---------------
EXEC sp_LayThongTinKhachHang @SDT_KH = '0123456789';

--------------------
DROP PROCEDURE sp_XemThongTinChiNhanh
GO

CREATE PROCEDURE sp_XemThongTinChiNhanh
    @MaChiNhanh INT -- Đầu vào: Mã chi nhánh
AS
BEGIN
    SET NOCOUNT ON;

    -- Kiểm tra xem mã chi nhánh có tồn tại không
    IF EXISTS (SELECT 1 FROM CHI_NHANH WHERE MA_CHI_NHANH = @MaChiNhanh)
    BEGIN


        SELECT *
        FROM 
            CHI_NHANH
        WHERE 
            MA_CHI_NHANH = @MaChiNhanh;
    END
    ELSE
    BEGIN
        
		PRINT N'Không tồn tại';
    END
END;
-----

EXEC sp_XemThongTinChiNhanh 
	@MaChiNhanh = 1;

----------------------

DROP PROCEDURE sp_TimChiNhanhKhuVuc
GO
CREATE PROCEDURE sp_TimChiNhanhKhuVuc
	@TenKhuVuc NVARCHAR(20)
AS
BEGIN
	IF EXISTS(SELECT 1 FROM THUC_DON WHERE KHU_VUC = @TenKhuVuc)
	BEGIN
		SELECT CN.MA_CHI_NHANH,
				CN.TEN_CHI_NHANH,
				CN.DIA_CHI,
				CN.THOI_GIAN_MO_CUA,
				CN.THOI_GIAN_DONG_CUA,
				CN.SDT_CN,
				CN.CO_BAI_XE_MAY,
				CN.CO_BAI_XE_HOI,
				CN.MA_THUC_DON,
				CN.EID,
				TD.KHU_VUC
		FROM CHI_NHANH CN
		JOIN THUC_DON TD ON TD.MA_THUC_DON = CN.MA_THUC_DON
		WHERE TD.KHU_VUC = @TenKhuVuc
	END

END;
----------
EXEC sp_TimChiNhanhKhuVuc 
	@TenKhuVuc = N'Hà Nội'
-------------------------
DROP PROCEDURE sp_XemThucDon
GO
CREATE PROCEDURE sp_XemThucDon
	@MaChiNhanh INT
AS
BEGIN
	IF EXISTS (SELECT 1 FROM CHI_NHANH WHERE MA_CHI_NHANH = @MaChiNhanh)
	BEGIN
		SELECT CT_TD.MA_THUC_DON,
			CT_TD.MUC,
			CT_TD.DID,
			MA.TEN_MON_AN,
			MA.GIA,
			CTPV.SO_LUONG_BAN
		FROM CHI_NHANH CN
		JOIN THUC_DON TD ON TD.MA_THUC_DON = CN.MA_THUC_DON
		JOIN CHI_TIET_THUC_DON CT_TD ON CT_TD.MA_THUC_DON = TD.MA_THUC_DON
		JOIN CHI_TIET_PHUC_VU CTPV ON CTPV.DID = CT_TD.DID AND CTPV.MA_CHI_NHANH = @MaChiNhanh
		JOIN MON_AN MA ON MA.DID = CT_TD.DID
		WHERE CN.MA_CHI_NHANH = @MaChiNhanh AND CTPV.TRANG_THAI_PHUC_VU <> 0;
	END
END;
-----------------
EXEC sp_XemThucDon
	@MaChiNhanh = 1

------------------------
DROP PROCEDURE sp_XemLichSuDatHang
GO
CREATE PROCEDURE sp_XemLichSuDatHang
	@SDT_KH CHAR(10)
AS
BEGIN
	SELECT *
	FROM PHIEU_DAT
	WHERE SDT_KH = @SDT_KH
END;
--------------------
EXEC sp_XemLichSuDatHang 
	@SDT_KH = '0123123122'

---------------------------
DROP PROCEDURE sp_KiemTraHangThe
GO

CREATE PROCEDURE sp_KiemTraHangThe
    @CID INT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;

        -- Biến tạm để lưu thông tin
        DECLARE @LoaiThe NVARCHAR(10);
        DECLARE @TichLuy FLOAT;
        DECLARE @NgayLap DATE;
        DECLARE @NgayLamMoi DATE = FORMAT(GETDATE(), 'dd-MM');
        DECLARE @NgayHomNay DATE = FORMAT(GETDATE(), 'dd-MM');
        DECLARE @LoaiTheMoi NVARCHAR(10);

        -- Lấy thông tin thẻ thành viên hiện tại
        SELECT @LoaiThe = LOAI_THE, @TichLuy = TICH_LUY_1_NAM, @NgayLap = LICH_SU_BIEN_DOI.
        FROM LICH_SU_BIEN_DOI
        WHERE CID = @CID AND THOI_GIAN = (SELECT MAX(THOI_GIAN) FROM LICH_SU_BIEN_DOI WHERE CID = @CID);

        -- Kiểm tra nếu NGAY_LAM_MOI = hôm nay
        IF EXISTS (
            SELECT 1
            FROM THE_THANH_VIEN
            WHERE CID = @CID AND FORMAT(NGAY_LAM_MOI, 'dd-MM') = @NgayHomNay
        )
        BEGIN
            -- Cập nhật ngày làm mới
            UPDATE THE_THANH_VIEN
            SET NGAY_LAM_MOI = @NgayHomNay
            WHERE CID = @CID;

            -- Xử lý logic hạng thẻ
            IF @LoaiThe = 'SILVER'
            BEGIN
                IF @TichLuy >= 100 -- Đạt GOLD
                    SET @LoaiTheMoi = 'GOLD';
                ELSE IF @TichLuy >= 50 -- Giữ SILVER
                    SET @LoaiTheMoi = 'SILVER';
                ELSE -- Xuống Membership
                    SET @LoaiTheMoi = 'Membership';
            END
            ELSE IF @LoaiThe = 'GOLD'
            BEGIN
                IF @TichLuy >= 100 -- Giữ GOLD
                    SET @LoaiTheMoi = 'GOLD';
                ELSE -- Xuống SILVER
                    SET @LoaiTheMoi = 'SILVER';
            END
            ELSE -- Nếu là Membership, kiểm tra để đạt SILVER
            BEGIN
                IF @TichLuy >= 100
                    SET @LoaiTheMoi = 'SILVER';
            END

            -- Nếu hạng thẻ thay đổi, cập nhật lịch sử
            IF @LoaiTheMoi IS NOT NULL AND @LoaiTheMoi <> @LoaiThe
            BEGIN
                INSERT INTO LICH_SU_BIEN_DOI (CID, THOI_GIAN, LOAI_THE, TICH_LUY_1_NAM)
                VALUES (@CID, @NgayHomNay, @LoaiTheMoi, @TichLuy);
            END
        END;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;


----------------------------
DROP PROCEDURE sp_TaoTaiKhoanKhachHang
GO

CREATE PROCEDURE sp_TaoTaiKhoanKhachHang
    @SDT_KH CHAR(10),
    @MatKhau NVARCHAR(100),
    @HoTen NVARCHAR(50),
    @KetQua INT OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;

        -- Mã hóa mật khẩu
        DECLARE @MatKhauMaHoa VARBINARY(MAX);
        SET @MatKhauMaHoa = HASHBYTES('SHA2_256', @MatKhau);

        -- Kiểm tra khách hàng đã tồn tại trong bảng KHACH_HANG chưa
        IF NOT EXISTS (
            SELECT 1
            FROM KHACH_HANG
            WHERE SDT_KH = @SDT_KH
        )
        BEGIN
            -- Nếu chưa, thêm khách hàng mới vào bảng KHACH_HANG
            INSERT INTO KHACH_HANG (SDT_KH, HO_TEN)
            VALUES (@SDT_KH, @HoTen);
        END

        -- Kiểm tra tài khoản đã tồn tại trong bảng TAI_KHOAN_KHACH_HANG chưa
        IF EXISTS (
            SELECT 1
            FROM TAI_KHOAN_KHACH_HANG
            WHERE SDT_KH = @SDT_KH
        )
        BEGIN
            SET @KetQua = 0; -- Tài khoản đã tồn tại
            ROLLBACK TRANSACTION;
            RETURN;
        END

        -- Tạo tài khoản mới trong bảng TAI_KHOAN_KHACH_HANG
        INSERT INTO TAI_KHOAN_KHACH_HANG (SDT_KH, MAT_KHAU)
        VALUES (@SDT_KH, @MatKhauMaHoa);

        SET @KetQua = 1; -- Tạo tài khoản thành công
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        SET @KetQua = -1; -- Lỗi hệ thống
    END CATCH
END;

DECLARE @KetQua INT;

EXEC sp_TaoTaiKhoanKhachHang 
    @SDT_KH = '0123456789',
    @MatKhau = 'MatKhauKhachHang',
    @HoTen = 'Nguyen Van A',
    @KetQua = @KetQua OUTPUT;

SELECT @KetQua;
---------------------
DROP PROCEDURE sp_DangNhapKhachHang
GO
CREATE PROCEDURE sp_DangNhapKhachHang
    @SDT CHAR(10),
    @MatKhau NVARCHAR(100),
    @KetQua INT OUTPUT
AS
BEGIN
    BEGIN TRY
        -- Mã hóa mật khẩu
        DECLARE @MatKhauMaHoa VARBINARY(MAX);
        SET @MatKhauMaHoa = HASHBYTES('SHA2_256', @MatKhau);

        -- Kiểm tra thông tin đăng nhập trong bảng TAI_KHOAN_KHACH_HANG
        IF EXISTS (
            SELECT 1
            FROM TAI_KHOAN_KHACH_HANG
            WHERE SDT_KH = @SDT AND MAT_KHAU = @MatKhauMaHoa
        )
        BEGIN
			BEGIN
				SELECT SDT_KH
				FROM TAI_KHOAN_KHACH_HANG
				WHERE SDT_KH = @SDT AND MAT_KHAU = @MatKhauMaHoa
			END
            SET @KetQua = 1; -- Đăng nhập thành công
        END
        ELSE
        BEGIN
            SET @KetQua = 0; -- Sai số điện thoại hoặc mật khẩu
        END
    END TRY
    BEGIN CATCH
        SET @KetQua = -1; -- Lỗi hệ thống
    END CATCH
END;


DECLARE @SDT_KH CHAR(10) = '0123456789';
DECLARE @MatKhau NVARCHAR(100) = 'MatKhauKhachHang';
DECLARE @KetQua INT;

EXEC sp_DangNhapKhachHang 
    @SDT = @SDT_KH,
    @MatKhau = @MatKhau,
    @KetQua = @KetQua OUTPUT;

SELECT @KetQua;

-----------------------------
DROP PROCEDURE sp_TaoTaiKhoanNhanVien
GO
CREATE PROCEDURE sp_TaoTaiKhoanNhanVien
    @SDT_NV CHAR(10),
    @MatKhau NVARCHAR(100),
    @EID INT,
    @KetQua INT OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;

        -- Mã hóa mật khẩu
        DECLARE @MatKhauMaHoa VARBINARY(MAX);
        SET @MatKhauMaHoa = HASHBYTES('SHA2_256', @MatKhau);

        -- Kiểm tra tài khoản đã tồn tại trong bảng TAI_KHOAN_NHAN_VIEN chưa
        IF EXISTS (
            SELECT 1
            FROM TAI_KHOAN_NHAN_VIEN
            WHERE SDT_NV = @SDT_NV
        )
        BEGIN
            SET @KetQua = 0; -- Tài khoản đã tồn tại
            ROLLBACK TRANSACTION;
            RETURN;
        END

        -- Thêm tài khoản mới vào bảng TAI_KHOAN_NHAN_VIEN
        INSERT INTO TAI_KHOAN_NHAN_VIEN (SDT_NV, MAT_KHAU, EID)
        VALUES (@SDT_NV, @MatKhauMaHoa, @EID);

        SET @KetQua = 1; -- Tạo tài khoản thành công
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        SET @KetQua = -1; -- Lỗi hệ thống
    END CATCH
END;

DECLARE @KetQua INT;

EXEC sp_TaoTaiKhoanNhanVien 
    @SDT_NV= '0987654321',
    @MatKhau = '0000',
    @EID = 1,
    @KetQua = @KetQua OUTPUT;

SELECT @KetQua;

-----------------------------
DROP PROCEDURE sp_DangNhapNhanVien
GO
CREATE PROCEDURE sp_DangNhapNhanVien
    @SDT CHAR(10),
    @MatKhau NVARCHAR(100),
    @KetQua INT OUTPUT
AS
BEGIN
    BEGIN TRY
        -- Mã hóa mật khẩu
        DECLARE @MatKhauMaHoa VARBINARY(MAX);
        SET @MatKhauMaHoa = HASHBYTES('SHA2_256', @MatKhau);

        -- Kiểm tra thông tin đăng nhập trong bảng TAI_KHOAN_NHAN_VIEN
        IF EXISTS (
            SELECT 1
            FROM TAI_KHOAN_NHAN_VIEN
            WHERE SDT_NV = @SDT AND MAT_KHAU = @MatKhauMaHoa
        )
        BEGIN
			BEGIN
				SELECT TKNV.EID, NV.MA_CHI_NHANH
				FROM TAI_KHOAN_NHAN_VIEN TKNV
				JOIN NHAN_VIEN NV ON NV.EID = TKNV.EID
				WHERE TKNV.SDT_NV = @SDT AND MAT_KHAU = @MatKhauMaHoa
			END
            SET @KetQua = 1; -- Đăng nhập thành công
        END
        ELSE
        BEGIN
            SET @KetQua = 0; -- Sai số điện thoại hoặc mật khẩu
        END
    END TRY
    BEGIN CATCH
        SET @KetQua = -1; -- Lỗi hệ thống
    END CATCH
END;

DECLARE @SDT_NV CHAR(10) = '0987654321';
DECLARE @MatKhau NVARCHAR(100) = '0000';
DECLARE @KetQua INT;

EXEC sp_DangNhapNhanVien 
    @SDT = @SDT_NV,
    @MatKhau = @MatKhau,
    @KetQua = @KetQua OUTPUT;

SELECT @KetQua;

-----------------------------------
CREATE PROCEDURE sp_LaySoLuongBanAn
	@EID INT
AS
BEGIN
	SELECT CN.SO_LUONG_BAN
	FROM CHI_NHANH CN
	JOIN NHAN_VIEN NV ON NV.MA_CHI_NHANH = CN.MA_CHI_NHANH
	WHERE NV.EID = @EID
END;
GO
-----------------
DROP PROCEDURE sp_UpdateBanAnTrangThai
GO
CREATE PROCEDURE sp_UpdateBanAnTrangThai
    @EID INT,
	@Ngay Date
AS
BEGIN

	IF @Ngay IS NULL
		SET @Ngay = GETDATE()
    -- Lấy mã chi nhánh của nhân viên
    DECLARE @MaChiNhanh INT;

    SELECT @MaChiNhanh = MA_CHI_NHANH
    FROM NHAN_VIEN
    WHERE EID = @EID;

	UPDATE BAN_AN
	SET TRANG_THAI = 0
	WHERE MA_CHI_NHANH = @MaChiNhanh

		BEGIN

			UPDATE BAN_AN
			SET TRANG_THAI = 1
			WHERE MA_CHI_NHANH = @MaChiNhanh
			AND MA_BAN IN (
				SELECT MA_BAN
				FROM DAT_BAN_ONLINE DBO
				JOIN PHIEU_DAT PD ON PD.MA_PHIEU_DAT = DBO.MA_PHIEU_DAT
				WHERE PD.MA_CHI_NHANH = @MaChiNhanh
				AND CAST(NGAY_DAT AS DATE) = CAST(@Ngay AS DATE) 
				AND TRANG_THAI = 1
			);

			UPDATE BAN_AN
			SET TRANG_THAI = 1
			WHERE MA_CHI_NHANH = @MaChiNhanh
			AND MA_BAN IN (
				SELECT MA_BAN
				FROM DAT_TAI_CHO DTC
				JOIN PHIEU_DAT PD ON PD.MA_PHIEU_DAT = DTC.MA_PHIEU_DAT
				WHERE PD.MA_CHI_NHANH = @MaChiNhanh
				AND CAST(NGAY_LAP AS DATE) = CAST(@Ngay AS DATE) 
				AND TRANG_THAI = 1
			);
		END

    -- Lấy danh sách bàn theo mã chi nhánh của nhân viên
    SELECT DISTINCT BA.MA_BAN, BA.SO_LUONG, BA.TRANG_THAI, PD_DBO .SO_LUONG_KHACH,PD_DBO .GIO_DEN,PD_DBO .GHI_CHU, 
					PD_DBO.LOAI_PHIEU AS LOAI_PHIEU_ONLINE,PD_DBO.MA_PHIEU_DAT AS MA_PHIEU_ONLINE, PD_DBO.SDT_KH AS SDT_KH_ONLINE,
					PD_DTC.MA_PHIEU_DAT AS MA_PHIEU_TAI_CHO,PD_DTC.LOAI_PHIEU AS LOAI_PHIEU_TAI_CHO, PD_DTC.SDT_KH AS SDT_KH_TAI_CHO
					,CN.MA_CHI_NHANH
	FROM BAN_AN BA
	JOIN CHI_NHANH CN ON CN.MA_CHI_NHANH = BA.MA_CHI_NHANH
	LEFT JOIN ( SELECT DBO.MA_BAN, DBO.SO_LUONG_KHACH,DBO.GIO_DEN,DBO.GHI_CHU,DBO.NGAY_DAT, PD.MA_CHI_NHANH, PD.LOAI_PHIEU, DBO.MA_PHIEU_DAT, PD.SDT_KH
				FROM DAT_BAN_ONLINE DBO
				JOIN PHIEU_DAT PD ON PD.MA_PHIEU_DAT = DBO.MA_PHIEU_DAT
				WHERE PD.TRANG_THAI = 1 AND DBO.NGAY_DAT = CAST(@Ngay AS DATE)) AS PD_DBO 
				ON PD_DBO.MA_CHI_NHANH = BA.MA_CHI_NHANH AND PD_DBO.MA_BAN = BA.MA_BAN
	LEFT JOIN (SELECT DTC.MA_BAN, DTC.MA_PHIEU_DAT, PD.MA_CHI_NHANH, PD.LOAI_PHIEU,PD.SDT_KH
				FROM DAT_TAI_CHO DTC
				JOIN PHIEU_DAT PD ON PD.MA_PHIEU_DAT = DTC.MA_PHIEU_DAT
				WHERE PD.TRANG_THAI = 1 AND CAST(PD.NGAY_LAP AS DATE) = CAST(@Ngay AS DATE) ) AS PD_DTC
				ON PD_DTC.MA_CHI_NHANH = BA.MA_CHI_NHANH AND PD_DTC.MA_BAN = BA.MA_BAN
    WHERE BA.MA_CHI_NHANH = @MaChiNhanh
		
    -- Lọc các phiếu đặt online theo mã chi nhánh và ngày hiện tại, chỉ cập nhật trạng thái nếu trạng thái là 'ĐANG ĐẶT'
    

END;
GO
EXEC sp_UpdateBanAnTrangThai
		@EID =1,
		@Ngay = NULL
---------------------------------
DROP PROCEDURE sp_LayChiTietPhieuDat
GO
CREATE PROCEDURE sp_LayChiTietPhieuDat
	@MaPhieuDat int
AS
BEGIN
	SELECT CTPD.DID, CTPD.SO_LUONG, MA.TEN_MON_AN, MA.GIA
	FROM CHI_TIET_PHIEU_DAT CTPD
	JOIN MON_AN MA ON MA.DID = CTPD.DID
	WHERE CTPD.MA_PHIEU_DAT = @MaPhieuDat
END;
GO

DROP PROCEDURE sp_KiemTraTheThanhVien
GO
CREATE PROCEDURE sp_KiemTraTheThanhVien
	@MaPhieuDat INT,
	@KetQua INT OUTPUT
AS
BEGIN
	IF EXISTS ( SELECT *
				FROM PHIEU_DAT PD
				JOIN THE_THANH_VIEN TTV ON TTV.SDT_KH = PD.SDT_KH
				WHERE MA_PHIEU_DAT = @MaPhieuDat
				)
				BEGIN
					SELECT CTTD.DIEM, PD.SDT_KH
					FROM PHIEU_DAT PD
					JOIN THE_THANH_VIEN TTV ON TTV.SDT_KH = PD.SDT_KH
					JOIN CHI_TIET_TICH_DIEM CTTD ON CTTD.CID = TTV.CID
					WHERE MA_PHIEU_DAT = @MaPhieuDat

					SET @KetQua = 1;
				END

				
	ELSE SET @KetQua = 0;
END;



-------
DROP PROCEDURE sp_LayHoaDonTuPhieuDat
GO
CREATE PROCEDURE sp_LayHoaDonTuPhieuDat
	@MaPhieuDat INT,
	@MaHoaDon INT OUTPUT
AS
BEGIN
	SELECT @MaHoaDon = HOA_DON.MA_HOA_DON
	FROM HOA_DON
	WHERE HOA_DON.MA_PHIEU_DAT = @MaPhieuDat
END;
------------------------
DROP PROCEDURE sp_LayDanhSachBanKhaDung
GO
CREATE PROCEDURE sp_LayDanhSachBanKhaDung
	@NgayDen DATE,
	@SoLuong INT,
	@MaChiNhanh INT
AS
BEGIN
	DECLARE @SoLuongKhachCuaBan INT;
	IF @SoLuong % 2 = 1 
		SET @SoLuongKhachCuaBan = @SoLuong + 1;
	ELSE 
		SET @SoLuongKhachCuaBan = @SoLuong;
	SELECT BA.MA_BAN 
	FROM BAN_AN BA
	WHERE BA.MA_CHI_NHANH = @MaChiNhanh AND BA.SO_LUONG = @SoLuongKhachCuaBan
	
	EXCEPT 

	SELECT BA.MA_BAN
	FROM BAN_AN BA
	JOIN PHIEU_DAT PD ON PD.MA_CHI_NHANH = BA.MA_CHI_NHANH
	JOIN DAT_BAN_ONLINE DBO ON DBO.MA_BAN = BA.MA_BAN
	WHERE PD.TRANG_THAI = 1 AND BA.SO_LUONG = @SoLuongKhachCuaBan AND  CAST(DBO.NGAY_DAT AS DATE) = CAST(@NgayDen AS DATE)

END;

CREATE PROCEDURE sp_ThemMonAn
	@DID INT,
	@SoLuong INT,
	@MaChiNhanh INT,
	@CoGiaoHang INT
AS
BEGIN

END;