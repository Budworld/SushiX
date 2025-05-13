import React, { useState } from 'react';
import { Drawer, List, ListItem, ListItemText, Divider, IconButton, Avatar, Typography, Collapse, Box, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close'; // Icon để đóng Sidebar
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link } from 'react-router-dom';  // Dùng Link của react-router-dom 
import { styled } from '@mui/system';
import { useUser } from '../App'
const CustomListItem = styled(ListItem)(({ theme }) => ({
  backgroundColor: '#444444', // Nền tối cho các ListItem
  color: 'white', // Màu chữ sáng để dễ đọc trên nền tối
  '&:hover': {
    background: 'linear-gradient(to right, #e3f2fd, #bbdefb)',
    color: '#5d4037',
  },
  display: 'flex',
  marginRight: '50px',
  alignItems: 'center',
}));

const Sidebar = ({ open, toggleSidebar,  }) => {
    const { userType,setUserType } = useUser();
  
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false); // Dropdown trạng thái

  const toggleAccountDropdown = () => {
    console.log(userType);
    setAccountDropdownOpen(!accountDropdownOpen); // Đóng/mở dropdown
  };

  const handleLogout = () => {
    alert("Đăng xuất");
    console.log('Đăng xuất');
  };

  return (
    <Drawer
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          backgroundColor: '#333333', // Thay đổi màu nền của Sidebar
          color: '#ffffff', // Màu chữ sáng để dễ đọc trên nền tối
        },
      }}
      variant="temporary" // Temporary để dễ đóng/mở trên các thiết bị
      anchor="left"
      open={open}
      onClose={toggleSidebar} // Đóng Sidebar khi bấm ngoài vùng Drawer
    >
      <div style={{ width: '240px' }}>
        {/* Nút đóng Sidebar */}
        <IconButton onClick={toggleSidebar} style={{ margin: '8px' }}>
          <CloseIcon />
        </IconButton>
        <Divider />
      </div>

      {/* Danh sách các mục */}
      <List>
        {/* Xem thông tin cá nhân chỉ cho loại người dùng 0 và 1 */}
        {(userType == 0 || userType == 1) && (
          <CustomListItem button component={Link} to='/personal-info'>
            <ListItemText primary="Xem thông tin cá nhân" />
          </CustomListItem>
        )}

        {/* Quản lý thông tin hành khách */}
        {userType == 0 && (
          <CustomListItem button component={Link} to='/create-membercard'>
            <ListItemText primary="Tạo thẻ thành viên" />
          </CustomListItem>
        )}

        {userType == 0 && (
          <CustomListItem button component={Link} to='/Tao-phieu-dat-tai-cho'>
            <ListItemText primary="Tạo phiếu đặt cho khách hàng" />
          </CustomListItem>
        )}

        {userType == 0 && (
          <CustomListItem button component={Link} to='/Check-Booking-Online'>
            <ListItemText primary="Kiểm tra phiếu đặt bàn online" />
          </CustomListItem>
        )}
        {userType == 0 && (
          <CustomListItem button component={Link} to='/Delivery-List'>
            <ListItemText primary="Xem danh sách giao hàng" />
          </CustomListItem>
        )}
        {userType == 0 && (
          <CustomListItem button component={Link} to='/Revenue-Dashboard'>
            <ListItemText primary="Thống kê doanh thu" />
          </CustomListItem>
        )}

        {userType == 0 && (
          <CustomListItem button component={Link} to='/Best-Selling-Dashboard'>
            <ListItemText primary="Thống kê món bán chạy nhất" />
          </CustomListItem>
        )}
        {userType == 0 && (
          <CustomListItem button component={Link} to='/Employee-List'>
            <ListItemText primary="[Thống kê] Danh sách nhân viên" />
          </CustomListItem>
        )}
        {userType == 0 && (
          <CustomListItem button component={Link} to='/Admin-Employee-List'>
            <ListItemText primary="[Admin] Chuyển giao nhân sự" />
          </CustomListItem>
        )}
        
        {userType !== 1 && (
          <CustomListItem button component={Link} to='/branch-info'>
            <ListItemText primary="Xem thông tin chi nhánh" />
          </CustomListItem>
        )}

        {userType == 1 && (
          <CustomListItem button component={Link} to='/order-history'>
            <ListItemText primary="Xem lịch sử đặt hàng" />
          </CustomListItem>
        )}




      </List>

      <Divider />
      {/* Nút Đăng Xuất chỉ cho loại người dùng 0 và 1 */}
      {(userType == 0 || userType == 1) && (
        <Box sx={{ 
          display: 'flex',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 2, 
        }}>
          <Button
            variant="contained"
            color="error"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{
              width: '80%', // Chiều rộng nút
              height: '56px', // Chiều cao nút
              fontSize: '16px', // Tăng kích thước chữ
              fontWeight: 'bold',
              borderRadius: '12px', // Bo tròn nút
            }}
          >
            Đăng Xuất
          </Button>
        </Box>
      )}

    </Drawer>
  );
};

export default Sidebar;
