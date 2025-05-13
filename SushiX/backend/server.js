const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Cấu hình kết nối SQL Server
const config = {
  user: 'sa',
  password: 'AAaa@@11',
  server: 'localhost',
  database: 'SUSHIX',
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

// Kết nối SQL Server
sql.connect(config, (err) => {
  if (err) {
    console.error('Error connecting to SQL Server:', err);
    process.exit();
  }
  console.log('Connected to SQL Server');
});

// API - Đăng nhập
app.post('/login', async (req, res) => {
  try {
    const { phone, password, userType } = req.body;
    console.log(phone);
    console.log(password);
    console.log(userType);

    let procName = userType == 1 ? 'sp_DangNhapKhachHang' : 'sp_DangNhapNhanVien';
    console.log(procName);


    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('SDT', sql.NVarChar, phone)
          .input('MatKhau', sql.NVarChar, password)
          .output('KetQua', sql.Int)
          .execute(procName);

          const ketQua = result.output.KetQua;

    console.log(ketQua);
    console.log(result.recordset);

    if (ketQua === 1) {
      // Xử lý khi đăng nhập thành công
      res.json(result.recordset);
    } else if (ketQua === 0) {
      console.log('Tài khoản không tồn tại hoặc sai thông tin đăng nhập.');
      res.status(404).json({ success: false, message: 'Tài khoản không tồn tại' });
    } else {
      console.log('Lỗi hệ thống.');
      res.status(500).json({ success: false, message: 'Lỗi hệ thống' });
    }

  } catch (error) {
    console.error('Lỗi khi gọi procedure:', error); // Log lỗi chi tiết
    res.status(500).json({ success: false, message: 'Lỗi server', error });
  }
});



////////////////////////////////////////
app.get('/regions', async (req, res) => {
  try {
    const pool = await sql.connect();
    const result = await pool.query('SELECT DISTINCT KHU_VUC FROM THUC_DON');
    console.log(result.recordset);
    res.json(result.recordset);
  } catch (err) {
    console.error('Error querying KHU_VUC table', err);
    res.status(500).json({ error: 'Error fetching regionregion data' });
  }
});

/////////////////////////////////////////
app.get('/branches', async (req, res) => {
  try {
    const query = `
      SELECT DISTINCT TD. KHU_VUC, CN. MA_CHI_NHANH, CN.TEN_CHI_NHANH
      FROM THUC_DON TD
      LEFT JOIN CHI_NHANH CN ON CN.MA_THUC_DON = TD.MA_THUC_DON
    `;
    const pool = await sql.connect();
    const result = await pool.query(query);
    console.log(result.recordset);

    res.json(result.recordset); // Gửi danh sách khu vực về client
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});
/////////////////////////////////////////
app.get('/branches/:id', async (req, res) => {
  const branchId = req.params.id;

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('MaChiNhanh', sql.Int, branchId)
          .execute('sp_XemThongTinChiNhanh');

    res.json(result.recordset); // Gửi danh sách khu vực về client
    console.log(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});
////////////////////////////////////////////
app.get('/menus/:id', async (req,res) => {
  const branchId = req.params.id;

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('MaChiNhanh', sql.Int, branchId)
          .execute('sp_XemThucDon');

    res.json(result.recordset); // Gửi danh sách khu vực về client
    console.log(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});

////////////////////////////////////////
app.post('/create-member-card', async (req, res) => {
  const { EID, CCCD, gender, phone, fullName } = req.body;
  console.log(EID);
  console.log(CCCD);
  console.log(gender);
  console.log(phone);
  console.log(fullName);
  if (!EID || !CCCD || !gender || !phone || !fullName) {
    return res.status(400).json({ error: 'Không được để trống bất kỳ trường thông tin nào.' });
  }
  
  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('CCCD', sql.Int, CCCD)
          .input('GioiTinh',sql.Int,gender)
          .input('SDT_KH',sql.Char,phone)
          .input('HoTen',sql.NVarChar,fullName)
          .input('EID',sql.Int,EID)
          .output('KetQua',sql.Int)
          .execute('sp_TaoTheThanhVien');
          
          const ketQua = result.output.KetQua;

          console.log(ketQua);      

    // res.json(result.recordset); // Gửi danh sách khu vực về client
    res.json(ketQua);
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});

////////////////////////////////////////
app.get('/customer/:SDT', async (req,res) => {
  const SDT_KH = req.params.SDT;
  console.log("SDT:", SDT_KH);
  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('SDT_KH', sql.Char, SDT_KH)
          .execute('sp_LayThongTinKhachHang');

    res.json(result.recordset); // Gửi danh sách khu vực về client
    console.log(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});

//////////////////////////////////////
app.post('/customer/signup', async (req, res) => {
  const { phone,password, fullName } = req.body;
  console.log("1 ",phone);
  console.log("2 ",password);
  console.log("3",fullName);

  if (!phone || !password || !fullName ) {
    return res.status(400).json({ error: 'Không được để trống bất kỳ trường thông tin nào.' });
  }
  
  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('SDT_KH', sql.Char, phone)
          .input('MatKhau',sql.NVarChar,password)
          .input('HoTen',sql.NVarChar,fullName)
          .output('KetQua',sql.Int)
          .execute('sp_TaoTaiKhoanKhachHang');
          
          const ketQua = result.output["KetQua"];
          console.log(result);
          console.log(ketQua);      

    // res.json(result.recordset); // Gửi danh sách khu vực về client
    res.status(200).json(ketQua);
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});
///////////////////////////////////////
app.get('/orders/:SDT', async (req,res) => {
  const SDT_KH = req.params.SDT;
  console.log("SDT:", SDT_KH);
  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
          .input('SDT_KH', sql.Char, SDT_KH)
          .execute('sp_XemLichSuDatHang');

    res.json(result.recordset); // Gửi danh sách khu vực về client
    console.log(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send('Lỗi khi truy vấn dữ liệu');
  }
});


// API lấy danh sách bàn dựa trên EID
app.get("/tables/info", async (req, res) => {
  const { eid, date} = req.query;
  console.log("Ngay:", date);
  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("EID", sql.Int, eid) // Truyền tham số EID
      .input("Ngay", sql.Date, date)
      .execute("sp_UpdateBanAnTrangThai"); // Tên stored procedure

    console.log(result);
    res.status(200).json(result.recordset); // Trả về danh sách bàn
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi lấy danh sách bàn" });
  }
});

//////////////////////////////// API lấy chi tiết phiếu đặt bàn
app.get("/tables/ChiTietPhieuDat", async (req, res) => {
  const { MaPhieuDat } = req.query;
  console.log("mã phiếu đặt: ", MaPhieuDat);
  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("MaPhieuDat", sql.Int, MaPhieuDat) // Truyền tham số EID
      .execute("sp_LayChiTietPhieuDat"); // Tên stored procedure

    console.log(result);
    res.status(200).json(result.recordset); // Trả về danh sách bàn
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi lấy danh sách bàn" });
  }
});
//////////////////////Tạo API đặt bàn tại chỗ
app.post("/tables/DatBanOff", async (req, res) => {
  const { ma_chi_nhanh, eid, sdt_kh,ten_kh,ma_ban } = req.body;
  console.log(ma_chi_nhanh);
  console.log(eid);
  console.log(sdt_kh);
  console.log(ten_kh);
  console.log(ma_ban);
  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("ma_chi_nhanh", sql.Int, ma_chi_nhanh)
      .input("eid", sql.Int, eid)
      .input("sdt_kh", sql.Char, sdt_kh)
      .input("ten_khach_hang", sql.NVarChar, ten_kh)
      .input("ma_ban", sql.Int, ma_ban)
      .output("ma_phieu_dat",sql.Int) 
      .execute("sp_tao_phieu_dat_mon_tai_cho"); // Tên stored procedure

    console.log(result.output["ma_phieu_dat"]);
    res.status(200).json({ ma_phieu_dat: result.output["ma_phieu_dat"] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi tạo phiếu đặt bàn" });
  }
});
////////////////////////// API tạo hóa đơn ngay khi đặt bàn
app.post("/tables/DatBanOff/CreateInvoice", async (req, res) => {
  const { ma_phieu_dat } = req.body;
  console.log(ma_phieu_dat);
  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("ma_phieu_dat", sql.Int, ma_phieu_dat)
      .execute("sp_tao_hoa_don"); // Tên stored procedure

    console.log(result);
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi tạo hóa đơn" });
  }
});
////////////////////////// API lấy hóa đơn từ phiếu đặt
app.get("/tables/Invoice", async (req, res) => {
  const { MaPhieuDat } = req.query;
  console.log("mã phiếu đặt hehe: ", MaPhieuDat);
  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("MaPhieuDat", sql.Int, MaPhieuDat) // Truyền tham số EID
      .output("MaHoaDon", sql.Int)
      .execute("sp_LayHoaDonTuPhieuDat"); // Tên stored procedure

    console.log("Đây là mã hóa đơn", result.output["MaHoaDon"]);
    res.status(200).json({MaHoaDon: result.output["MaHoaDon"]}); // Trả về danh sách bàn
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi lấy hóa đơn từ phiếu đặt" });
  }
});
////////////////////////// API thêm món vào phiếu đặt
app.post("/ThemMonVaoPhieu", async (req, res) => {
  const { ma_phieu_dat, ma_mon, so_luong} = req.body;
  console.log(ma_phieu_dat);
  console.log(ma_mon);
  console.log(so_luong);

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("ma_phieu_dat", sql.Int, ma_phieu_dat)
      .input("did", sql.Int, ma_mon)
      .input("so_luong", sql.Int, so_luong)
      .execute("sp_them_mon_an_vao_phieu"); // Tên stored procedure

    console.log(result);
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi thêm món ăn vào phiếu đặt" });
  }
});
//////////////////////////////// API kiểm tra thẻ thành viên
app.get("/tables/KiemTraTheThanhVien", async (req, res) => {
  const { MaPhieuDat } = req.query;
  console.log("Mã phiếu đặt: ", MaPhieuDat);

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("MaPhieuDat", sql.Int, MaPhieuDat) // Truyền tham số MaPhieuDat
      .output("KetQua", sql.Int)
      .execute("sp_KiemTraTheThanhVien"); // Tên stored procedure

    console.log("Output KetQua: ", result.output["KetQua"]);
    console.log("Recordset: ", result.recordset);

    // Trả về cả output và recordset
    res.status(200).json({
      KetQua: result.output["KetQua"],
      Recordset: result.recordset
    });
  } catch (err) {
    console.error("Lỗi khi kiểm tra thẻ thành viên:", err);
    res.status(500).json({ error: "Lỗi khi kiểm tra thẻ thành viên" });
  }
});

//////////////////////////////// API thanh toán 
app.post("/tables/Payment", async (req, res) => {
  const {ma_hoa_don, sdt_kh_thanh_toan, diem_su_dung, ma_ban } = req.body;
  console.log("1",ma_hoa_don);
  console.log("2",sdt_kh_thanh_toan);
  console.log("3",diem_su_dung);
  console.log("4",ma_ban);
  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("ma_hoa_don", sql.Int, ma_hoa_don)
      .input("sdt_kh_thanh_toan", sql.Char, sdt_kh_thanh_toan)
      .input("diem_su_dung", sql.Float, diem_su_dung)
      .input("ma_ban", sql.Int, ma_ban)
      .output("KetQua", sql.Int)
      .execute("sp_finalize_hoa_don"); // Tên stored procedure

      console.log("Output KetQua: ", result.output["KetQua"]);
  
      // Trả về output 
      res.status(200).json({
        KetQua: result.output["KetQua"]
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi tạo hóa đơn" });
  }
});
//////////////////////////////// API feedback 
app.post("/tables/Feedback", async (req, res) => {
  const {diem_phuc_vu, diem_vi_tri, diem_mon_an, diem_khong_gian,binh_luan,ma_hoa_don } = req.body;
  console.log("1",diem_phuc_vu);
  console.log("2",diem_vi_tri);
  console.log("3",diem_mon_an);
  console.log("4",diem_khong_gian);
  console.log("5",binh_luan);
  console.log("6",ma_hoa_don);

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("diem_phuc_vu", sql.Float, diem_phuc_vu)
      .input("diem_vi_tri", sql.Float, diem_vi_tri)
      .input("diem_mon_an", sql.Float, diem_mon_an)
      .input("diem_khong_gian", sql.Float, diem_khong_gian)
      .input("binh_luan", sql.NVarChar, binh_luan)
      .input("ma_hoa_don", sql.Float, ma_hoa_don)
      .execute("sp_them_danh_gia_dich_vu"); // Tên stored procedure

      console.log(result);
  
      // Trả về output 
      res.status(200).json({
       result
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi đánh giá dịch vụ" });
  }
});
//////////////////////////////// API Lấy danh sách bàn
app.get("/tables/booking-online/available-tables", async (req, res) => {
  const { menuBranchId, people, nextDate } = req.query;
  console.log("1",menuBranchId);
  console.log("2",people);
  console.log("3",nextDate);

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("MaChiNhanh", sql.Int, menuBranchId) // Truyền tham số MaPhieuDat
      .input("SoLuong", sql.Int, people) // Truyền tham số MaPhieuDat
      .input("NgayDen", sql.Date, nextDate) // Truyền tham số MaPhieuDat
      .execute("sp_LayDanhSachBanKhaDung"); // Tên stored procedure

    console.log("Recordset: ", result.recordset);

    // Trả về cả output và recordset
    res.status(200).json(
       result.recordset
    );
  } catch (err) {
    console.error("Lỗi khi lấy danh sách bàn:", err);
    res.status(500).json({ error: "Lỗi khi lấy danh sách bàn" });
  }
});

//////////////////////////////// API feedback 
app.post("/submitBooking", async (req, res) => {
  const {ma_ban, ma_chi_nhanh, ngay_dat, so_luong_khach, gio_den, ghi_chu, sdt_kh } = req.body;
  console.log("1",ma_ban);
  console.log("2",ma_chi_nhanh);
  console.log("3",ngay_dat);
  console.log("4",gio_den);
  console.log("5",ghi_chu);
  console.log("6",sdt_kh);

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("ma_ban", sql.Int, ma_ban)
      .input("ma_chi_nhanh", sql.Int, ma_chi_nhanh)
      .input("ngay_dat", sql.Date, ngay_dat)
      .input("so_luong_khach", sql.Int, so_luong_khach)
      .input("gio_den", sql.Time,gio_den)
      .input("ghi_chu", sql.NVarChar, ghi_chu)
      .input("sdt_kh", sql.Char, sdt_kh)
      .output("ma_phieu_dat",sql.Int)
      .execute("sp_tao_phieu_dat_web"); // Tên stored procedure

      console.log(result);
      console.log(result.output["ma_phieu_dat"]);
      // Trả về output 
      res.status(200).json({
       ma_phieu_dat: result.output["ma_phieu_dat"],
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi đánh giá dịch vụ" });
  }
});
//////////////////////////////// API feedback 
app.post("/submitDelivery", async (req, res) => {
  const {ma_chi_nhanh, ngay_giao_hang, gio_giao_hang, ghi_chu, sdt_kh,dia_chi } = req.body;
  console.log("1",dia_chi);
  console.log("2",ma_chi_nhanh);
  console.log("3",ngay_giao_hang);
  console.log("4",gio_giao_hang);
  console.log("5",ghi_chu);
  console.log("6",sdt_kh);

  try {
    const pool = await sql.connect();

    const result = await pool
      .request()
      .input("dia_chi", sql.NVarChar, dia_chi)
      .input("ma_chi_nhanh", sql.Int, ma_chi_nhanh)
      .input("ngay_giao_hang", sql.Date, ngay_giao_hang)
      .input("gio_giao_hang", sql.Time,gio_giao_hang)
      .input("ghi_chu", sql.NVarChar, ghi_chu)
      .input("sdt_kh", sql.Char, sdt_kh)
      .output("ma_phieu_dat",sql.Int)
      .execute("sp_giao_hang_tu_xa"); // Tên stored procedure

      console.log(result);
      console.log(result.output["ma_phieu_dat"]);
      // Trả về output 
      res.status(200).json({
       ma_phieu_dat: result.output["ma_phieu_dat"],
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi đánh giá dịch vụ" });
  }
});

// API lấy dữ liệu doanh thu theo ngày
app.get('/revenue/daily', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_ThongKeDoanhThuNgay');
      
    const labels = result.recordset.map(row => row.NGAY_THANH_TOAN);
    const data = result.recordset.map(row => ({
      doanhThuTruocGiam: row.DOANH_THU_TRUOC_GIAM,
      doanhThuSauGiam: row.DOANH_THU_SAU_GIAM
    }));
    console.log(labels);
    console.log(data);
    res.json({ labels, data });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});


// API lấy dữ liệu doanh thu theo tháng
app.get('/revenue/monthly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_ThongKeDoanhThuThang');
      
    const labels = result.recordset.map(row => row.THANG);
    const data = result.recordset.map(row => ({
      doanhThuTruocGiam: row.DOANH_THU_TRUOC_GIAM,
      doanhThuSauGiam: row.DOANH_THU_SAU_GIAM
    }));
    console.log(labels);
    console.log(data);
    res.json({ labels, data });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});



// API lấy dữ liệu doanh thu theo quý
app.get('/revenue/quarterly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);
  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_ThongKeDoanhThuQuy');
      
    const labels = result.recordset.map(row => row.QUY);
    const data = result.recordset.map(row => ({
      doanhThuTruocGiam: row.DOANH_THU_TRUOC_GIAM,
      doanhThuSauGiam: row.DOANH_THU_SAU_GIAM
    }));
    console.log(labels);
    console.log(data);
    res.json({ labels, data });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});


// API lấy dữ liệu doanh thu theo năm
app.get('/revenue/yearly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_ThongKeDoanhThuNam');
      
    const labels = result.recordset.map(row => row.NAM);
    const data = result.recordset.map(row => ({
      doanhThuTruocGiam: row.DOANH_THU_TRUOC_GIAM,
      doanhThuSauGiam: row.DOANH_THU_SAU_GIAM
    }));
    console.log(labels);
    console.log(data);
    res.json({ labels, data });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu doanh thu theo năm
app.get('/best-selling/daily', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_MonBanChayNhatNgay');
      
      const data = result.recordset.map(row => ({
        tenMonAn: row.TEN_MON_AN,
        soLuongBan: row.SO_LUONG_BAN
      }));
      console.log(data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu doanh thu theo năm
app.get('/best-selling/monthly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_MonBanChayNhatThang');
      
      const data = result.recordset.map(row => ({
        tenMonAn: row.TEN_MON_AN,
        soLuongBan: row.SO_LUONG_BAN
      }));
      console.log(data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu doanh thu theo năm
app.get('/best-selling/quarterly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_MonBanChayNhatQuy');
      
      const data = result.recordset.map(row => ({
        tenMonAn: row.TEN_MON_AN,
        soLuongBan: row.SO_LUONG_BAN
      }));
      console.log(data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu doanh thu theo năm
app.get('/best-selling/yearly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_MonBanChayNhatNam');
      
    const data = result.recordset.map(row => ({
      tenMonAn: row.TEN_MON_AN,
      soLuongBan: row.SO_LUONG_BAN
    }));
    console.log(data);
    res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu món bán chạy nhất ngay
app.get('/total-sales/daily', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_TongSoLuongBanNgay');
      
      const data = result.recordset;
      console.log("Tổng ngày",data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});
// API lấy dữ liệu món bán chạy nhất tháng
app.get('/total-sales/monthly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_TongSoLuongBanThang');
      
      const data = result.recordset;
      console.log("Tổng tháng",data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});
// API lấy dữ liệu món bán chạy nhất quý
app.get('/total-sales/quarterly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_TongSoLuongBanQuy');
      
      const data = result.recordset;
      console.log("Tổng quý",data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});
// API lấy dữ liệu món bán chạy nhất năm
app.get('/total-sales/yearly', async (req, res) => {
  const maChiNhanh = req.query.ma_chi_nhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_TongSoLuongBanNam');
      
      const data = result.recordset;
      console.log("Tổng năm:", data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu danh sách nhân viên
app.get('/employees-list/branch', async (req, res) => {
  const maChiNhanh = req.query.MaChiNhanh;
  console.log(maChiNhanh);

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input('MaChiNhanh', sql.Int, maChiNhanh)
      .execute('sp_XemDanhSachNhanVien');
      
      const data = result.recordset;
      console.log("Nhân viên:", data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

// API lấy dữ liệu toàn bộ danh sách nhân viên
app.get('/employees-list/all', async (req, res) => {


  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .execute('sp_XemToanBoNhanVien');
      
      const data = result.recordset;
      console.log("Nhân viên:", data);
      res.json( data );

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});
// API đổi chi nhánh cho nhân viên
app.put('/employees/:EID/branch', async (req, res) => {
  const { EID } = req.params;
  const { newBranch } = req.body;

  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input("EID", sql.Int, EID)
      .input("MaChiNhanh", sql.Int,newBranch)
      .execute('sp_ChuyenNhanSu');
      
      if (result) {
        res.status(200).send('Chi nhánh đã được cập nhật thành công.');
      }

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});
// API lấy thông tin giao hàng
app.get('/delivery-list', async (req, res) => {
  const { MaChiNhanh, nextDate} = req.query;
  console.log("1: ", MaChiNhanh);
  console.log("2: ", nextDate);
  try {
    const pool = await sql.connect(); // Đảm bảo kết nối
    const result = await pool.request()
      .input("NgayGiaoHang", sql.Date, nextDate)
      .input("MaChiNhanh", sql.Int,MaChiNhanh)
      .execute('sp_XemDanhSachGiaoHang');
      
      console.log(result.recordset);
      if (result) {
        res.status(200).send(result.recordset);
      }

  } catch (error) {
    console.error(error);
    res.status(500).send('Error executing stored procedure.');
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

