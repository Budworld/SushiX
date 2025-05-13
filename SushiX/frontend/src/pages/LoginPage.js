import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TextField, Button, Box, Typography, Container, Paper, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../App'; 



function LoginPage() {  // Thêm setUserType vào props
  const { userType,setUserType } = useUser();


  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer'); // Mặc định là khách hàng
  const navigate = useNavigate();

  useEffect(() => {
    },[userType]);

    const handleLogin = async () => {
      try {
        const response = await axios.post('http://localhost:4000/login', { phone, password, userType: role });
        console.log(response.data);
        if (response.data) {
          console.log('Đăng nhập thành công:', response.data);
          if(role == 0) {
          const { EID,MA_CHI_NHANH } = response.data[0]; // Lấy EID từ response
          console.log('EID: ', EID);
          console.log('MA CHI NHANH: ', MA_CHI_NHANH);
          localStorage.setItem('EID', EID);
          localStorage.setItem('MA_CHI_NHANH', MA_CHI_NHANH);

          }
          if(role == 1){
            const {SDT_KH} = response.data[0];
            console.log('SDT_KH: ',SDT_KH);
            localStorage.setItem('SDT_KH', SDT_KH);
          }
          // Cập nhật userType và lưu EID vào Local Storage hoặc State cục bộ
          setUserType(role); // set userType
          localStorage.setItem('role', role);
    
          // Redirect đến trang chính dựa trên userType
          navigate(`/`);
        } else {
          console.error('Đăng nhập thất bại:', response.data.message);
        }
      } catch (error) {
        console.error('Lỗi khi đăng nhập:', error);
      }
    };
    

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h5" gutterBottom textAlign="center">
          Đăng nhập
        </Typography>
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          noValidate
          sx={{ mt: 2 }}
        >
          <RadioGroup
            row
            aria-label="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            sx={{ mb: 2 }}
          >
            <FormControlLabel value="1" control={<Radio />} label="Khách hàng" />
            <FormControlLabel value="0" control={<Radio />} label="Nhân viên" />
          </RadioGroup>

          <TextField
            label="Số điện thoại"
            fullWidth
            margin="normal"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <TextField
            label="Mật khẩu"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" fullWidth onClick={handleLogin}>
              Đăng nhập
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/signup')}
              sx={{ mt: 2 }}
            >
              Đăng ký
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default LoginPage;
