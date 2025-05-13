import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Button,
  TextField,
} from "@mui/material";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MenuDetails = ({ branchId, open, onClose, maPhieuDat }) => {
  const [menuDetails, setMenuDetails] = useState([]);
  const [currentPageMenu, setCurrentPageMenu] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [soLuongPerRow, setSoLuongPerRow] = useState({}); // Một object để lưu số lượng cho từng món ăn
  const rowsPerPage = 5;

  useEffect(() => {
    if (branchId && open) {
      axios
        .get(`http://localhost:4000/menus/${branchId}`)
        .then((response) => setMenuDetails(response.data))
        .catch((error) => console.error("Failed to fetch menu details:", error));
    }
  }, [branchId, open]);

  const filteredMenu = menuDetails.filter((menuItem) =>
    menuItem.TEN_MON_AN.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedMenu = filteredMenu.slice(
    (currentPageMenu - 1) * rowsPerPage,
    currentPageMenu * rowsPerPage
  );

  const handleNextPageMenu = () => {
    if (currentPageMenu * rowsPerPage < filteredMenu.length) {
      setCurrentPageMenu((prev) => prev + 1);
    }
  };

  const handlePreviousPageMenu = () => {
    if (currentPageMenu > 1) {
      setCurrentPageMenu((prev) => prev - 1);
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPageMenu(1); // Reset về trang đầu tiên khi tìm kiếm
  };

  const handleAddToPhieuDat = (maMon) => {
    const soLuong = soLuongPerRow[maMon] || 1;
    console.log('Số lượng: ', soLuong);
  
    axios.post("http://localhost:4000/ThemMonVaoPhieu", {
      ma_phieu_dat: maPhieuDat,
      ma_mon: maMon,
      so_luong: soLuong,
    })
    .then(response => {
      alert("Thêm thành công");
      toast.success('Thêm thành công!');   
      console.log("Thêm thành công", response.data);
      setSoLuongPerRow(prev => {
        const newSoLuong = { ...prev };
        newSoLuong[maMon] = 1; // Đặt lại số lượng về 1 sau khi thêm thành công
        return newSoLuong;
      });
    })
    .catch(error => console.error("Lỗi khi thêm vào phiếu đặt:", error));
  };
  

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiPaper-root": {
          width: "calc(100% - 32px)", // Trừ khoảng cách từ hai bên
          maxWidth: "none",
          height: "1000px",
          padding: "16px",
        },
      }}
    >
      <DialogTitle>
        <Typography variant="h6" gutterBottom>
          Thực Đơn
        </Typography>
        <Button
          onClick={onClose}
          style={{
            position: "absolute",
            right: 16,
            top: 16,
          }}
          variant="outlined"
          color="error"
        >
          Đóng
        </Button>
      </DialogTitle>
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "calc(100% - 56px)", // Trừ phần tiêu đề
        }}
      >
        <TextField
          label="Tìm kiếm món ăn"
          variant="outlined"
          fullWidth
          margin="normal"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <TableContainer
          component={Paper}
          sx={{
            width: "100%", // Cố định chiều rộng của TableContainer
            height: "calc(100% - 88px)", // Trừ khoảng trống của tiêu đề và nút
            overflow: "auto",
            marginBottom: "16px",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "primary.light" }}>

                <TableCell align="center" sx={{ fontWeight: "bold", color: "white" }}>
                  Tên Món
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: "bold", color: "white" }}>
                  Giá (VNĐ)
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: "bold", color: "white" }}>
                  Mục
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: "bold", color: "white" }}>
                  Số lượng còn
                </TableCell>
                {maPhieuDat && (
                  <>
                    <TableCell align="center" sx={{ fontWeight: "bold", color: "white" }}>
                      Số Lượng
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: "bold", color: "white" }}>
                      Thêm vào Phiếu Đặt
                    </TableCell>
                  </>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {displayedMenu.map((menuItem, index) => (
                <TableRow key={index} sx={{ height: '40px' }}> {/* Giảm chiều cao của TableRow */}
                  <TableCell align="center">{menuItem.TEN_MON_AN}</TableCell>
                  <TableCell align="center">{menuItem.GIA.toLocaleString('vi-VN')} VNĐ</TableCell>
                  <TableCell align="center">{menuItem.MUC}</TableCell>
                  <TableCell align="center">{menuItem.SO_LUONG_BAN}</TableCell>

                  {maPhieuDat && (
                    <>
                      <TableCell align="center">
                      <TextField 
                        type="number" 
                        min="1"
                        value={soLuongPerRow[menuItem.DID] || 1} // Dữ liệu số lượng cho từng món
                        onChange={(e) => setSoLuongPerRow({
                            ...soLuongPerRow,
                            [menuItem.DID]: e.target.value // Gán giá trị mới cho số lượng của món cụ thể
                        })}
                        />

                      </TableCell>
                      <TableCell align="center">
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={() => handleAddToPhieuDat(menuItem.DID, 1)}
                        >
                          Thêm
                        </Button>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button onClick={handlePreviousPageMenu} disabled={currentPageMenu === 1}>
            Trang trước
          </Button>
          <Typography>
            Trang {currentPageMenu} / {Math.ceil(filteredMenu.length / rowsPerPage)}
          </Typography>
          <Button
            onClick={handleNextPageMenu}
            disabled={currentPageMenu * rowsPerPage >= filteredMenu.length}
          >
            Trang sau
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MenuDetails;
