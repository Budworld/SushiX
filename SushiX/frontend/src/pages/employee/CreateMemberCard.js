import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Box, Typography, Container, Paper } from '@mui/material';

function CreateMemberCard() {
  const initialCustomerInfo = {
    CCCD: '',
    gender: 1, // Giới tính: 1 - Nam, 0 - Nữ
    phone: '',
    fullName: '',
  };

  const [customerInfo, setCustomerInfo] = useState(initialCustomerInfo);

  const resetCustomerInfo = () => {
    setCustomerInfo(initialCustomerInfo); // Reset về trạng thái ban đầu
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo({ ...customerInfo, [name]: value });
  };

  const handleCreateMemberCard = async () => {
    const EID = localStorage.getItem('EID');
    const { CCCD, gender, phone, fullName } = customerInfo;
    console.log(EID);
    console.log(CCCD);
    console.log(gender);
    console.log(phone);
    console.log(fullName);
    // Kiểm tra tất cả các trường thông tin
    if (!EID || !CCCD || !gender || !phone || !fullName) {
      alert('Không được để trống bất kỳ trường thông tin nào.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:4000/create-member-card', { EID, CCCD, gender, phone, fullName });
      console.log(response.data);
      // Xử lý phản hồi từ backend
      if(response.data == 2) alert('Khách hàng đã tạo thẻ thành viên');
      if(response.data == 1) alert('Tạo thẻ thành viên thành công');
      if(response.data != 1 && response.data != 2) alert('Đã xảy ra lỗi khi tạo thẻ thành viên');
      resetCustomerInfo();
    } catch (error) {
      console.error('Lỗi khi tạo member card:', error);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h5" gutterBottom textAlign="center">
          Tạo Thẻ Thành Viên
        </Typography>
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleCreateMemberCard();
          }}
          noValidate
          sx={{ mt: 2 }}
        >
          <TextField
            label="CCCD"
            fullWidth
            margin="normal"
            name="CCCD"
            value={customerInfo.CCCD}
            onChange={handleInputChange}
          />
          <TextField
            label="Họ tên"
            fullWidth
            margin="normal"
            name="fullName"
            value={customerInfo.fullName}
            onChange={handleInputChange}
          />
          <TextField
            label="Số điện thoại"
            fullWidth
            margin="normal"
            name="phone"
            value={customerInfo.phone}
            onChange={handleInputChange}
          />
          <TextField
            label="Giới tính"
            fullWidth
            margin="normal"
            select
            SelectProps={{
              native: true,
            }}
            name="gender"
            value={customerInfo.gender}
            onChange={handleInputChange}
          >
            <option value={1}>Nam</option>
            <option value={0}>Nữ</option>
          </TextField>
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" fullWidth type="submit">
              Tạo Thẻ
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default CreateMemberCard;
