import React, { useState,useEffect } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu'; // Icon hình ba thanh ngang
import Sidebar from './Sidebar';
import { Link } from 'react-router-dom'; // Dùng Link của react-router-dom 
import { useUser } from '../App'
import { useNavigate } from 'react-router-dom';

const Header = () => {  // Thêm setUserType vào props
    const { userType,setUserType } = useUser();
    const navigate = useNavigate(); 

    useEffect(() => {
      const storedRole = localStorage.getItem('role');
      if (storedRole) {
        console.log(storedRole);
        setUserType(storedRole); // Cập nhật role vào state của context
      } else {
        console.warn('Role không tồn tại trong localStorage.');
      }
    }, [setUserType]);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Quản lý trạng thái mở/đóng Sidebar

  const handleLogout = () => {
    // Đặt userType là null
    setUserType(null);
    console.log(userType);
    // Cập nhật role trong localStorage là null
    localStorage.setItem('role', null);
    localStorage.setItem('SDT_KH', null);
    localStorage.setItem('EID', null);

    // Tùy chọn: Xóa hẳn key 'role' nếu cần
    // localStorage.removeItem('role');

    // Điều hướng đến trang đăng nhập hoặc trang chủ
    navigate('/');
  };

  const toggleSidebar = () => {
    console.log(userType);
    setSidebarOpen(!sidebarOpen); // Đảo ngược trạng thái mở/đóng Sidebar
  };

  return (
    <>
      <AppBar position="sticky" sx={{ background: 'linear-gradient(to right, #90caf9, #64b5f6)', color: '#1b5e20' }}>
        <Toolbar>
          {/* Nút menu */}
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleSidebar}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            SUSHIX
          </Typography>

          {/* Điều kiện hiển thị Button */}
          <Box>
            {userType === null ? (  // Chưa đăng nhập
              <>
                <Button color="inherit" component={Link} to="/login">
                  Đăng nhập
                </Button>
                <Button color="inherit" component={Link} to="/signup">
                  Đăng ký
                </Button>
              </>
            ) : (
              <Button color="inherit" onClick={() => handleLogout()}>
                Đăng xuất
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
    </>
  );
};  

export default Header;
