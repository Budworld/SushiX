import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, Divider } from '@mui/material';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);

  const fetchOrderHistory = async () => {
    const phone = localStorage.getItem('SDT_KH');
    try {
      const response = await axios.get(`http://localhost:4000/orders/${phone}`);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching order history:', error);
      alert('Có lỗi xảy ra khi lấy dữ liệu lịch sử đặt hàng. Vui lòng thử lại!');
    }
  };

  useEffect(() => {
    fetchOrderHistory();
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const mapLoaiPhieu = (loaiPhieu) => {
    switch (loaiPhieu) {
      case 0:
        return 'Phiếu đặt tại chỗ';
      case 1:
        return 'Đặt bàn online';
      case 2:
        return 'Giao hàng tận nơi';
      default:
        return 'Không xác định';
    }
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
        Lịch Sử Đặt Hàng
      </Typography>
      <Divider sx={{ marginBottom: 2 }} />
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.light' }}>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Mã Phiếu Đặt</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Ngày Lập</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Loại phiếu</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Mã Chi Nhánh</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Mã Nhân Viên</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((order) => (
              <TableRow key={order.MA_PHIEU_DAT}>
                <TableCell align="center">{order.MA_PHIEU_DAT}</TableCell>
                <TableCell align="center">{new Date(order.NGAY_LAP).toLocaleString()}</TableCell>
                <TableCell align="center">{mapLoaiPhieu(order.LOAI_PHIEU)}</TableCell>
                <TableCell align="center">{order.MA_CHI_NHANH}</TableCell>
                <TableCell align="center"Q>{order.EID}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={orders.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPageOptions={[]}
      />
    </Box>
  );
};

export default OrderHistory;
