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
  Button,
  TextField,
  Typography,
  Box,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

const AdminEmployeeList = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [allEmployees, setAllEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState('Tất cả');
  const [searchEID, setSearchEID] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [newBranch, setNewBranch] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const pageSize = 8; // Số nhân viên trên mỗi trang

  const handleLogin = () => {
    const correctPassword = 'admin123'; // Đổi thành mật khẩu thật
    if (adminPassword === correctPassword) {
      setIsAuthenticated(true);
      setErrorMessage('');
    } else {
      setErrorMessage('Mật khẩu không đúng! Vui lòng thử lại.');
    }
  };

  useEffect(() => {
    const fetchBranchesAndEmployees = async () => {
      try {
        const [branchesResponse, employeesResponse] = await Promise.all([
          axios.get('http://localhost:4000/branches'),
          axios.get('http://localhost:4000/employees-list/all'),
        ]);
        setBranches([
          { MA_CHI_NHANH: 'Tất cả', TEN_CHI_NHANH: 'Tất cả' },
          ...branchesResponse.data,
        ]);
        setAllEmployees(employeesResponse.data);
        setFilteredEmployees(employeesResponse.data);
        setTotalPages(Math.ceil(employeesResponse.data.length / pageSize));
      } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
      }
    };

    if (isAuthenticated) {
      fetchBranchesAndEmployees();
    }
  }, [isAuthenticated]);

  const handleFilter = () => {
    let filtered = allEmployees;

    if (selectedBranch !== 'Tất cả') {
      filtered = filtered.filter(
        (employee) => employee.MA_CHI_NHANH === selectedBranch
      );
    }

    if (searchEID) {
      filtered = filtered.filter((employee) =>
        String(employee.EID).toLowerCase().includes(searchEID.toLowerCase())
      );
    }

    setFilteredEmployees(filtered);
    setTotalPages(Math.ceil(filtered.length / pageSize));
    setCurrentPage(1); // Reset về trang đầu
  };

  useEffect(() => {
    handleFilter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBranch, searchEID]);

  const displayedEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleOpenDialog = (employee) => {
    setSelectedEmployee(employee);
    setNewBranch('');
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedEmployee(null);
  };

  const handleChangeBranch = async () => {
    try {
      const response = await axios.put(`http://localhost:4000/employees/${selectedEmployee.EID}/branch`, {
        newBranch,
      });
  
      if (response.status === 200) {
        const updatedEmployees = allEmployees.map((employee) =>
          employee.EID === selectedEmployee.EID
            ? { ...employee, MA_CHI_NHANH: newBranch }
            : employee
        );
        setAllEmployees(updatedEmployees);
        setFilteredEmployees(updatedEmployees);
        alert("Chuyển nhân sự thành công!!!");
        handleCloseDialog(); // Đóng dialog sau khi cập nhật thành công
      } else {
        console.error('Cập nhật thất bại:', response);
      }
    } catch (error) {
      console.error('Lỗi khi cập nhật chi nhánh:', error);
    }
  };
  

  return (
    <Box sx={{ padding: 3 }}>
      {!isAuthenticated ? (
        <Box sx={{ maxWidth: 400, mx: 'auto', textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Admin Login
          </Typography>
          <TextField
            type="password"
            label="Nhập mật khẩu admin"
            variant="outlined"
            fullWidth
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>
            Đăng nhập
          </Button>
          {errorMessage && (
            <Typography color="error" sx={{ mt: 2 }}>
              {errorMessage}
            </Typography>
          )}
        </Box>
      ) : (
        <Box>
          <Typography variant="h4" sx={{ textAlign: 'center', mb: 3 }}>
            Danh sách nhân viên
          </Typography>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="branch-select-label">Chọn chi nhánh</InputLabel>
            <Select
              labelId="branch-select-label"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
            >
              {branches.map((branch) => (
                <MenuItem
                  key={branch.MA_CHI_NHANH}
                  value={branch.MA_CHI_NHANH}
                >
                  {`${branch.MA_CHI_NHANH} - ${branch.TEN_CHI_NHANH}`}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Tìm theo mã nhân viên"
            variant="outlined"
            fullWidth
            value={searchEID}
            onChange={(e) => setSearchEID(e.target.value)}
            sx={{ mb: 3 }}
          />
          <TableContainer component={Paper} elevation={3} sx={{ mt: 3 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="center"><strong>EID</strong></TableCell>
                  <TableCell align="center"><strong>Họ Tên</strong></TableCell>
                  <TableCell align="center"><strong>Mã Chi Nhánh</strong></TableCell>
                  <TableCell align="center"><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedEmployees.length > 0 ? (
                  displayedEmployees.map((employee) => (
                    <TableRow key={employee.EID}>
                      <TableCell align="center">{employee.EID}</TableCell>
                      <TableCell align="center">{employee.HO_TEN}</TableCell>
                      <TableCell align="center">{employee.MA_CHI_NHANH}</TableCell>
                      <TableCell align="center">
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={() => handleOpenDialog(employee)}
                        >
                          Chuyển Chi Nhánh
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      Không có dữ liệu nhân viên.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(e, page) => setCurrentPage(page)}
              color="primary"
            />
          </Box>
          <Dialog open={isDialogOpen} onClose={handleCloseDialog} maxWidth="md">
            <DialogTitle>Chuyển Chi Nhánh</DialogTitle>
            <DialogContent>
              <FormControl fullWidth>
                <InputLabel id="new-branch-select-label">Chọn chi nhánh</InputLabel>
                <Select
                  labelId="new-branch-select-label"
                  value={newBranch}
                  onChange={(e) => setNewBranch(e.target.value)}
                >
                  {branches
                    .filter((branch) => branch.MA_CHI_NHANH !== 'Tất cả')
                    .map((branch) => (
                      <MenuItem
                        key={branch.MA_CHI_NHANH}
                        value={branch.MA_CHI_NHANH}
                      >
                        {`${branch.MA_CHI_NHANH} - ${branch.TEN_CHI_NHANH}`}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Hủy</Button>
              <Button onClick={handleChangeBranch} variant="contained" color="primary">
                Xác Nhận
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      )}
    </Box>
  );
};

export default AdminEmployeeList;

