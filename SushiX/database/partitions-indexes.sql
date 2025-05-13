-- Phan vung theo loai phieu dat cua phieu dat
use sushix
GO
alter database sushix add filegroup FG0_pd
alter database sushix add filegroup FG1_pd
alter database sushix add filegroup FG2_pd

alter database sushix add file
(
NAME ='partition_phieu_dat_loai0',
FILENAME = '.\partition_phieu_dat_loai0.mdf',
SIZE = 10MB,
MAXSIZE = 200MB,
FILEGROWTH = 10MB
) to filegroup FG0_pd

alter database sushix add file
(
NAME = 'partition_phieu_dat_loai1',
FILENAME = '.\partition_phieu_dat_loai1.ndf', 
SIZE = 10MB, 
MAXSIZE = 200MB,
FILEGROWTH = 10MB
) to filegroup FG1_pd

alter database sushix add file
(
NAME = 'partition_phieu_dat_loai2', 
FILENAME = 'partition_phieu_dat_loai2.ndf',
SIZE = 10MB,
MAXSIZE = 200MB,
FILEGROWTH = 10MB
) to filegroup FG2_pd
GO

CREATE PARTITION FUNCTION f_phan_loai_phieu (INT)
AS RANGE left
FOR VALUES ( 0, 1, 2)

GO
CREATE PARTITION SCHEME scheme_phieu_dat
AS PARTITION f_phan_loai_phieu
TO (FG1_pd, FG2_pd, FG3_pd )
GO

ALTER TABLE PHIEU_DAT DROP CONSTRAINT PK_PD 

ALTER TABLE PHIEU_DAT ADD PRIMARY KEY NONCLUSTERED (MA_PHIEU_DAT ASC) ON [PRIMARY] 

CREATE CLUSTERED INDEX IDX_NGAY_LAP
ON (NGAY_LAP)
ON scheme_PHIEU_DAT(NGAY_LAP)

-- Phan vung theo ngay thanh toan cua hoa don
alter database sushix add filegroup FG0_hd
alter database sushix add filegroup FG1_hd
alter database sushix add filegroup FG2_hd

alter database sushix add file
(
NAME ='partition_hoa_don_2025',
FILENAME = '.\partition_hoa_don_2025.mdf',
SIZE = 10MB,
MAXSIZE = 200MB,
FILEGROWTH = 10MB
) to filegroup FG0_hd

alter database sushix add file
(
NAME = 'partition_hoa_don_2026',
FILENAME = '.\partition_hoa_don_2026.ndf', 
SIZE = 10MB, 
MAXSIZE = 200MB,
FILEGROWTH = 10MB
) to filegroup FG1_hd

alter database sushix add file
(
NAME = 'partition_hoa_don_2027', 
FILENAME = 'partition_hoa_don_2027.ndf',
SIZE = 10MB,
MAXSIZE = 200MB,
FILEGROWTH = 10MB
) to filegroup FG2_hd
GO

CREATE PARTITION FUNCTION f_phan_hoa_don (datetime)
AS RANGE right
FOR VALUES ( '01-01-2025', '01-01-2026', '01-01-2027')

GO
CREATE PARTITION SCHEME scheme_hoa_don
AS PARTITION f_phan_hoa_don
TO (FG0_hd, FG1_hd, FG2_hd)
GO

ALTER TABLE HOA_DON DROP CONSTRAINT PK_HD 

ALTER TABLE HOA_DON ADD PRIMARY KEY NONCLUSTERED (MA_HOA_DON ASC) ON [PRIMARY] 

CREATE CLUSTERED INDEX IDX_NGAY_THANH_TOAN
ON (NGAY_THANH_TOAN)
ON scheme_HOA_DON(NGAY_THANH_TOAN)

-- Cai chi muc tren thuoc tinh ten_mon_an cua bang mon_an
create nonclustered index idx_ten_mon_an on mon_an(ten_mon_an) include (gia)

declare @ten_mon nvarchar(70)
set @ten_mon = 'Ca saba nuong muoi'
select *
from MON_AN m
where @ten_mon = m.TEN_MON_AN

select *
from mon_an_no_index m
where @ten_mon = m.ten_mon_an
