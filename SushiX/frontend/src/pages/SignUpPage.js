import React, { useState } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Box,
  Typography,
  Select,
  MenuItem,
  Container,
  Paper
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

function SignUpPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [userType, setUserType] = useState('1'); // Mặc định là khách hàng
  const navigate = useNavigate();

  const handleSignUp = async () => {
    try {
      const response = await axios.post('http://localhost:4000/customer/signup', { phone, password,fullName});
      if (response.data) {
        console.log('Đăng ký thành công:', response.data);
        navigate('/');
        localStorage.setItem('role', 1);

      } else {
        console.error('Đăng ký thất bại:', response.data);
      }
    } catch (error) {
      console.error('Lỗi khi đăng ký:', error);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 8 }}>
        <Typography variant="h5" gutterBottom textAlign="center">
          Đăng ký
        </Typography>
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSignUp();
          }}
          noValidate
          sx={{ mt: 2 }}
        >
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
          <TextField
            label="Họ và tên"
            type="fullName"
            fullWidth
            margin="normal"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" fullWidth onClick={handleSignUp}>
              Đăng ký
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/login')}
              sx={{ mt: 2 }}
            >
              Đã có tài khoản? Đăng nhập
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default SignUpPage;
