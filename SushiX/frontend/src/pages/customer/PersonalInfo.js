import React, { useState, useEffect } from 'react';
import { Box, Typography, Divider } from '@mui/material';
import axios from 'axios';
import { StyledBox, StyledTypography, StyledPaper } from '../../components/StyledComponents';

const CustomerInfo = () => {
  const [customer, setCustomer] = useState(null);

  // Hàm chuyển đổi loại thẻ thành chuỗi hiển thị
  const mapLoaiThe = (loaiThe) => {
    switch (loaiThe) {
      case 0:
        return 'Thẻ thành viên';
      case 1:
        return 'Thẻ Silver';
      case 2:
        return 'Thẻ Gold';
      default:
        return 'Không xác định';
    }
  };

  const fetchCustomerData = async () => {
    const phone = localStorage.getItem('SDT_KH');
    try {
      const response = await axios.get(`http://localhost:4000/customer/${phone}`);
      setCustomer(response.data[0]);
    } catch (error) {
      console.error('Error fetching customer data:', error);
      alert('Có lỗi xảy ra khi lấy dữ liệu khách hàng. Vui lòng thử lại!');
    }
  };

  useEffect(() => {
    fetchCustomerData();
  }, []);

  return (
    <Box sx={{ padding: 3 }}>
      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
          Thông tin khách hàng
        </Typography>
        <Divider sx={{ marginBottom: 2 }} />

        {customer ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 2,
            }}
          >
            {[
              { label: 'Họ Tên', value: customer.HoTen },
              { label: 'Số Điện Thoại', value: customer.SoDienThoai },
            ].map((field, index) => (
              <StyledBox key={index}>
                <StyledTypography>
                  <strong>{field.label}:</strong>&nbsp;{field.value}
                </StyledTypography>
              </StyledBox>
            ))}
          </Box>
        ) : (
          <Typography variant="body1">Loading...</Typography>
        )}
      </StyledPaper>

      <StyledPaper>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
          Thẻ thành viên
        </Typography>
        <Divider sx={{ marginBottom: 2 }} />

        {customer ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 2,
            }}
          >
            {[
              { label: 'Mã Thẻ', value: customer.MaTheThanhVien },
              { label: 'Loại Thẻ', value: mapLoaiThe(customer.LoaiThe) }, // Sử dụng hàm mapLoaiThe
              { label: 'Giới Tính', value: customer.GioiTinh },
              { label: 'Căn Cước Công Dân', value: customer.CCCD },
              { label: 'Tích Lũy 1 Năm (VNĐ)', value: customer.TichLuy1Nam.toLocaleString('vi-VN')},
            ].map((field, index) => (
              <StyledBox key={index}>
                <StyledTypography>
                  <strong>{field.label}:</strong>&nbsp;{field.value}
                </StyledTypography>
              </StyledBox>
            ))}
          </Box>
        ) : (
          <Typography variant="body1">Loading...</Typography>
        )}
      </StyledPaper>
    </Box>
  );
};

export default CustomerInfo;
