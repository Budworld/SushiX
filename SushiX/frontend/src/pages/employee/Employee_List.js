import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from '@mui/material';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const pageSize = 8; // Số nhân viên mỗi trang

  // Fetch employees data
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        // Lấy MaChiNhanh từ localStorage
        const MaChiNhanh = localStorage.getItem('MA_CHI_NHANH');
  
        // Kiểm tra nếu MaChiNhanh tồn tại
        if (!MaChiNhanh) {
          console.error('MA_CHI_NHANH không tồn tại trong localStorage');
          return;
        }
  
        // Gửi yêu cầu đến backend với MaChiNhanh
        const response = await axios.get(`http://localhost:4000/employees-list/branch?MaChiNhanh=${MaChiNhanh}`);
        
        setEmployees(response.data);
        setTotalPages(Math.ceil(response.data.length / pageSize));
      } catch (error) {
        console.error('Error fetching employee data:', error);
      }
    };
  
    fetchEmployees();
  }, []);
  

  // Phân trang: Lấy dữ liệu theo trang hiện tại
  const getPaginatedData = () => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return employees.slice(startIndex, endIndex);
  };

  // Xử lý chuyển trang
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Danh sách nhân viên</h1>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Mã NV</strong></TableCell>
              <TableCell><strong>Họ tên</strong></TableCell>
              <TableCell><strong>Ngày sinh</strong></TableCell>
              <TableCell><strong>Giới tính</strong></TableCell>
              <TableCell><strong>Số điện thoại</strong></TableCell>
              <TableCell><strong>Địa chỉ</strong></TableCell>
              <TableCell><strong>Ngày vào làm</strong></TableCell>
              <TableCell><strong>Bộ phận</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {getPaginatedData().map((employee) => (
              <TableRow key={employee.EID}>
                <TableCell>{employee.EID}</TableCell>
                <TableCell>{employee.HO_TEN}</TableCell>
                <TableCell>{new Date(employee.NGAY_SINH).toLocaleDateString('vi-VN')}</TableCell>
                <TableCell>{employee.GIOI_TINH === 1 ? 'Nam' : 'Nữ'}</TableCell>
                <TableCell>{employee.SDT_NV}</TableCell>
                <TableCell>{employee.DIA_CHI}</TableCell>
                <TableCell>{new Date(employee.NGAY_VAO_LAM).toLocaleDateString('vi-VN')}</TableCell>
                <TableCell>{employee.TEN_BO_PHAN}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Phân trang */}
      <div           
        style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
        <Button
          variant="contained"
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          style={{ marginRight: '10px' }}
        >
          Trang trước
        </Button>
        <span>Trang {currentPage} / {totalPages}</span>
        <Button
          variant="contained"
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          style={{ marginLeft: '10px' }}
        >
          Trang sau
        </Button>
      </div>
    </div>
  );
};

export default EmployeeList;
