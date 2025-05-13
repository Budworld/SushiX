import React, { useState, useEffect } from "react";
import axios from "axios";
import {Dialog, Box, Button, Typography, Paper, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { DatePicker, LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { addDays } from 'date-fns';
import MenuDetails from '../../components/Menu';
import Payment from '../../components/Payment';
const CheckBookingOnline = () => {
  const [tables, setTables] = useState([]); // Danh sách bàn
  const [selectedTable, setSelectedTable] = useState(null); // Bàn được chọn
  const [tableStats, setTableStats] = useState({ totalTables: 0, totalSeats: 0 }); // Thống kê số lượng
  const [formData, setFormData] = useState({ phoneNumber: "", fullName: "" }); // Form dữ liệu
  const [menuBranchId, setMenuBranchId] = useState(null);
  const [dialogOpenMenu, setDialogOpenMenu] = useState(false);
  const [dialogOpenPayment, setDialogOpenPayment] = useState(false);
  const [date, setDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1); // Thêm 1 ngày
    return today;
  });
    useEffect(() => {
    const fetchTables = async () => {
        
      try {
        const eid = localStorage.getItem("EID"); // Lấy EID từ localStorage
        console.log("Date: ",date);
        // Gọi API để lấy thông tin bàn
        const response = await axios.get("http://localhost:4000/tables/info", {
          params: { eid, date: addDays(date,1) },
        });

        if (response.data && Array.isArray(response.data)) {
          setTables(response.data); // Cập nhật danh sách bàn

          // Cập nhật thống kê số lượng
          const totalTables = response.data.length;
          const totalSeats = response.data.reduce((sum, table) => sum + table.SO_LUONG, 0);
          setTableStats({ totalTables, totalSeats });
        } else {
          throw new Error("Dữ liệu trả về không hợp lệ");
        }
      } catch (error) {
        console.error("Error fetching table info:", error);
        alert("Không thể tải thông tin bàn. Vui lòng thử lại!");
      }

    };

    fetchTables();
  }, [date]);

  useEffect(() => {
    console.log("Trạng thái dialogOpenMenu:", dialogOpenMenu);
    console.log("Trạng thái dialogOpenPayment:", dialogOpenPayment);

    if (dialogOpenMenu) {
      console.log("Menu dialog đã mở");
    }

    if (dialogOpenPayment) {
      console.log("Payment dialog đã mở");
    }
  }, [dialogOpenMenu, dialogOpenPayment]); 

  // Xử lý khi nhấn vào bàn
  const handleTableClick = async (table) => {
    setSelectedTable(table); // Lưu bàn được chọn
    console.log(table.TRANG_THAI);
    if (table.TRANG_THAI !== 0){
      // Gọi procedure để lấy chi tiết món ăn và số lượng
      const response = await axios.get("http://localhost:4000/tables/ChiTietPhieuDat", {
        params: { MaPhieuDat: table.MA_PHIEU_ONLINE|| table.MA_PHIEU_TAI_CHO }

      });

      setSelectedTable({ ...table, chiTiet: response.data });
    }
  };


  // Đóng khu vực thông tin phiếu đặt
  const handleClose = () => {
    setSelectedTable(null);
    setFormData({ phoneNumber: "", fullName: "" });
  };

  // Xử lý khi tạo phiếu đặt
  const handleCreateBooking = async () => {
    const ma_chi_nhanh = selectedTable.MA_CHI_NHANH;
    const eid = localStorage.getItem("EID")
    console.log("Mã chi nhánh:", selectedTable.MA_CHI_NHANH);
    console.log("EID: ",localStorage.getItem("EID"));
    if (selectedTable && formData.phoneNumber && formData.fullName) {
      try {
        const response = await axios.post('http://localhost:4000/tables/DatBanOff', {
          ma_chi_nhanh,  // Mã chi nhánh
          eid,          // ID nhân viên xử lý
          sdt_kh: formData.phoneNumber,            // Số điện thoại khách hàng
          ten_kh: formData.fullName,              // Họ tên khách hàng
          ma_ban: selectedTable.MA_BAN              // Mã bàn
        });

        if (response.status === 200) {
          const ma_phieu_dat = response.data.ma_phieu_dat;
          console.log("Mã phiếu đặt: ", ma_phieu_dat);
          // Cập nhật trạng thái bàn thành "Đã Đặt"
          const updatedTables = tables.map((table) =>
            table.MA_BAN === selectedTable.MA_BAN
              ? { ...table, TRANG_THAI: 1, MA_PHIEU_TAI_CHO : ma_phieu_dat }
              : table
          );
          setTables(updatedTables);
          alert(`Tạo phiếu đặt cho bàn ${selectedTable.MA_BAN} thành công!`);
          try {
            console.log("Ma phieu dat: ", ma_phieu_dat);
            const response = await axios.post('http://localhost:4000/tables/DatBanOff/CreateInvoice', {
    
              ma_phieu_dat: ma_phieu_dat      // mã phiếu đặt
            });
    
            if (response.status === 200) {
              console.log("Kết quả", response.data);
              // Cập nhật trạng thái bàn thành "Đã Đặt"
              setSelectedTable(null); // Đóng thông tin bàn sau khi đặt
              setFormData({ phoneNumber: "", fullName: "" });
    
            }
          } catch (error) {
            console.error("Đặt bàn thất bại", error);
            // Xử lý lỗi khi gửi API
          }

        }
      } catch (error) {
        console.error("Đặt bàn thất bại", error);
        // Xử lý lỗi khi gửi API
      }


    } else {
      alert("Nhập đầy đủ thông tin.");
    }
  };

  // Cập nhật form dữ liệu
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleCloseDialog = () => {
    setDialogOpenMenu(false);
    setMenuBranchId(null); // Reset state menu
    setDialogOpenPayment(false);
    setSelectedTable(null);


  };
  useEffect(() => {
    if (!dialogOpenMenu && !dialogOpenPayment && !menuBranchId && !selectedTable) {
      console.log("Dialog đã đóng và các trạng thái đã được đặt lại.");
      // Thực hiện các tác vụ bổ sung nếu cần
    }
  }, [dialogOpenMenu, menuBranchId, dialogOpenPayment, selectedTable]);
  

  // Gọi thêm món
  const handleAddOrder = (branchId) => {
    alert(`Gọi thêm món cho bàn ${selectedTable.MA_BAN}!`);
      console.log("Mã phiếu đặt: ",selectedTable.MA_PHIEU_ONLINE || selectedTable.MA_PHIEU_TAI_CHO);
      setMenuBranchId(selectedTable.MA_CHI_NHANH); // Lưu ID chi nhánh hiện tại
      setDialogOpenMenu(true);
  };

  // Thanh toán
  const handlePayment = () => {
    setDialogOpenPayment(true);
    // if (selectedTable) {
    //   const updatedTables = tables.map((table) =>
    //     table.MA_BAN === selectedTable.MA_BAN
    //       ? { ...table, TRANG_THAI: 0 }
    //       : table
    //   );
    //   setTables(updatedTables);
    //   alert(`Thanh toán bàn ${selectedTable.MA_BAN} thành công!`);
    //   setSelectedTable(null); // Đóng thông tin bàn sau khi thanh toán
    // }
  };

  // Tính kích thước bàn
  const getTableSize = (soLuong) => {
    const height = "80px"; // Chiều dọc cố định
    let width;

    switch (soLuong) {
      case 2:
        width = "100px";
        break;
      case 4:
        width = "140px";
        break;
      case 6:
        width = "180px";
        break;
      case 8:
        width = "220px";
        break;
      case 10:
        width = "260px";
        break;
      default:
        width = "100px";
    }

    return { width, height };
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        minHeight: "100vh",
        position: "relative",
        p: 3,
      }}
    >
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Chọn ngày"
                value={date}
                onChange={(newValue) => setDate(newValue)}
                shouldDisableDate={(date) => date < new Date()} // không cho chọn ngày trước ngày hiện tại
                minDate={new Date().setDate(new Date().getDate())} 
              />
            </LocalizationProvider>

      <Typography variant="h4" gutterBottom>
        Đặt bàn online
      </Typography>

      <Typography variant="h6" sx={{ mt: 2 }}>
        Tổng số lượng bàn: {tableStats.totalTables}
      </Typography>
      <Typography variant="h6">
        Tổng số lượng ghế: {tableStats.totalSeats}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 2,
          mt: 3,
        }}
      >
        {tables.map((table) => (
          <Button
            key={table.MA_BAN}
            variant="contained"
            onClick={() => handleTableClick(table)}
            sx={{
              width: getTableSize(table.SO_LUONG),
              height: getTableSize(table.SO_LUONG),
              backgroundColor: table.TRANG_THAI === 0 ? "green" : "red",
              color: "white",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: table.TRANG_THAI === 0 ? "darkgreen" : "darkred",
              },
            }}
          >
            Bàn {table.MA_BAN}
          </Button>
        ))}
      </Box>

      {selectedTable && (
        <Paper
          elevation={3}
          sx={{
            position: "absolute",
            right: "10%",
            top: "50%",
            transform: "translateY(-50%)",
            p: 3,
            width: "300px",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              {selectedTable.TRANG_THAI === 0 ? "Đặt Bàn" : "Thông Tin Bàn"}
            </Typography>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Typography>Mã Bàn: {selectedTable.MA_BAN}</Typography>
          <Typography>Số Lượng: {selectedTable.SO_LUONG}</Typography>
          {(selectedTable.MA_PHIEU_ONLINE || selectedTable.MA_PHIEU_TAI_CHO) && (
            <Typography>
              Mã Phiếu Đặt: {selectedTable.MA_PHIEU_ONLINE || selectedTable.MA_PHIEU_TAI_CHO}
            </Typography>
          )}
          {(selectedTable.SDT_KH_ONLINE || selectedTable.SDT_KH_TAI_CHO) && (
            <Typography>
              Số điện thoại khách hàng: {selectedTable.SDT_KH_ONLINE || selectedTable.SDT_KH_TAI_CHO}
            </Typography>
          )}

          {selectedTable.LOAI_PHIEU_ONLINE === 1 && (
            <>
              <Typography>Loại Phiếu: Đặt Bàn Online</Typography>
              <Typography>Số Lượng Khách: {selectedTable.SO_LUONG_KHACH}</Typography>
              <Typography>
                Giờ Đến:{" "}
                {selectedTable.GIO_DEN
                  ? new Date(selectedTable.GIO_DEN).toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Chưa cập nhật"}
              </Typography>

              <Typography>Ghi Chú: {selectedTable.GHI_CHU || "Không có ghi chú"}</Typography>
            </>
          )}
          {selectedTable.LOAI_PHIEU_TAI_CHO === 0 && (
            <>
              <Typography>Loại Phiếu: Đặt Bàn Tại Chỗ</Typography>
            </>
          )}

          {selectedTable.TRANG_THAI !== 0 && 
            <Typography variant="h6" gutterBottom sx={{mt:2, fontWeight: 'bold'}}>
              Thông tin món ăn
            </Typography>}
          {selectedTable.chiTiet && selectedTable.TRANG_THAI !== 0 &&(
            <TableContainer sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Tên Món Ăn</TableCell>
                    <TableCell align="center">Số Lượng</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedTable.chiTiet.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.TEN_MON_AN}</TableCell>
                      <TableCell align="center">{item.SO_LUONG}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          {selectedTable.TRANG_THAI === 0? (
            <>
              <TextField
                label="Số Điện Thoại"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                sx={{ mt: 2 }}
              />
              <TextField
                label="Họ Tên"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                sx={{ mt: 2 }}
              />
              <Button
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                onClick={handleCreateBooking}
              >
                Đặt Bàn
              </Button>
            </>
          ) : (
            <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleAddOrder}
              >
                Gọi Thêm Món
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handlePayment}
              >
                Huỷ đặt (yêu cầu thanh toán)
              </Button>
            </Box>
            
          )}
          <Dialog open={dialogOpenPayment} onClose={handleCloseDialog} maxWidth="md" fullWidth>
            <Payment openDialog={dialogOpenPayment} onClose={handleCloseDialog} MaBan={selectedTable.MA_BAN}
               MaPhieuDat={selectedTable.MA_PHIEU_ONLINE || selectedTable.MA_PHIEU_TAI_CHO} />
          </Dialog>

          <Dialog open={dialogOpenMenu} onClose={handleCloseDialog} maxWidth="md" fullWidth>
            <MenuDetails branchId={menuBranchId} open={dialogOpenMenu} onClose={handleCloseDialog} maPhieuDat={selectedTable.MA_PHIEU_ONLINE || selectedTable.MA_PHIEU_TAI_CHO} />
          </Dialog>
        </Paper>
      )}
    </Box>
  );
};

export default CheckBookingOnline;
