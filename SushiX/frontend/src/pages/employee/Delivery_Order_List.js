import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Dialog,
} from '@mui/material';
import { addDays } from 'date-fns';

import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

import Payment from '../../components/Payment';

const ViewDeliveryList = () => {
  const [deliveryData, setDeliveryData] = useState([]);
  const [dateFilter, setDateFilter] = useState(null); // Sử dụng DatePicker
  const [dialogOpenPayment, setDialogOpenPayment] = useState(false); // Dialog state
  const [selectedMaPhieuDat, setSelectedMaPhieuDat] = useState(null); // Mã phiếu đặt được chọn
  const branch = localStorage.getItem('MA_CHI_NHANH'); // Lấy mã chi nhánh từ localStorage

  useEffect(() => {
    const fetchDeliveryData = async () => {
      const nextDate = addDays(dateFilter, 1);
      console.log("Date: ", nextDate);
      console.log("Ma Chi Nhanh: ", branch);
      try {
        const response = await axios.get('http://localhost:4000/delivery-list', {
          params: {
            MaChiNhanh: branch,
            nextDate,
          }
        });
        console.log(response.data);
        if (Array.isArray(response.data) && response.data.length > 0) {
          setDeliveryData(response.data);
        } else {
          setDeliveryData([]); // Dữ liệu rỗng
        }
      } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
      }
    };

    if (branch && dateFilter) {
      fetchDeliveryData();
    }
  }, [branch, dateFilter]);

  // Hàm mở dialog và truyền mã phiếu đặt
  const handleOpenDialog = (maPhieuDat) => {
    setSelectedMaPhieuDat(maPhieuDat); // Lưu mã phiếu đặt được chọn
    setDialogOpenPayment(true); // Mở dialog
  };

  // Hàm đóng dialog
  const handleCloseDialog = () => {
    setDialogOpenPayment(false); // Đóng dialog
    setSelectedMaPhieuDat(null); // Reset mã phiếu đặt
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" sx={{ textAlign: 'center', mb: 3 }}>
        Danh Sách Đơn Hàng Giao Từ Xa
      </Typography>

      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          label="Tìm theo ngày giao hàng"
          value={dateFilter}
          onChange={(newValue) => setDateFilter(newValue)}
          renderInput={(params) => <TextField {...params} sx={{ mb: 3 }} />}
        />
      </LocalizationProvider>

      <TableContainer component={Paper} elevation={3} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center"><strong>Ngày Giao</strong></TableCell>
              <TableCell align="center"><strong>Mã Phiếu Đặt</strong></TableCell>
              <TableCell align="center"><strong>SĐT Khách Hàng</strong></TableCell>
              <TableCell align="center"><strong>Địa Chỉ Giao</strong></TableCell>
              <TableCell align="center"><strong>Giờ Giao</strong></TableCell>
              <TableCell align="center"><strong>Ghi Chú</strong></TableCell>
              <TableCell align="center"><strong>Thanh Toán</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {deliveryData.length > 0 ? (
              deliveryData.map((delivery, index) => (
                <TableRow key={index}>
                  <TableCell align="center">
                    {delivery.NGAY_DAT
                      ? new Date(delivery.NGAY_DAT).toLocaleDateString("vi-VN")
                      : "N/A"}
                  </TableCell>
                  <TableCell align="center">{delivery.MA_PHIEU_DAT || "N/A"}</TableCell>
                  <TableCell align="center">{delivery.SDT_KH || "N/A"}</TableCell>
                  <TableCell align="center">{delivery.DIA_CHI_GIAO || "N/A"}</TableCell>
                  <TableCell align="center">
                    {delivery.GIO_GIAO
                      ? new Date(delivery.GIO_GIAO).toLocaleTimeString("vi-VN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "N/A"}
                  </TableCell>
                  <TableCell align="center">{delivery.GHI_CHU || "N/A"}</TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleOpenDialog(delivery.MA_PHIEU_DAT)} // Gọi hàm khi nhấn
                    >
                      Thanh Toán
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  Không có dữ liệu.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog cho Thanh Toán */}
      <Dialog open={dialogOpenPayment} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <Payment
          openDialog={dialogOpenPayment}
          onClose={handleCloseDialog}
          MaPhieuDat={selectedMaPhieuDat} // Truyền mã phiếu đặt vào Payment
        />
      </Dialog>
    </Box>
  );
};

export default ViewDeliveryList;
