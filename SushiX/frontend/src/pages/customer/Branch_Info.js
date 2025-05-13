import React, { useState, useEffect } from "react";
import HelpIcon from '@mui/icons-material/Help';
import {
  Tooltip,
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography
} from "@mui/material";
import axios from 'axios';
import { StyledBox, StyledTypography, StyledPaper } from '../../components/StyledComponents';
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import MenuDetails from "../../components/Menu"; // Import component đã tách ra
import { DatePicker, LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { addDays } from 'date-fns';

const DetailField = ({ label, value }) => (
  <Box sx={{ marginBottom: 1 }}>
    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
      {label}:
    </Typography>
    <Typography variant="body1">{value}</Typography>
  </Box>
);

const Branch_Info = () => {
  const [branches, setBranches] = useState([]);
  const [regions, setRegions] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [dialogOpenInfo, setDialogOpenInfo] = useState(false);
  const [dialogOpenMenu, setDialogOpenMenu] = useState(false);

  const [branchDetails, setBranchDetails] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageMenu, setCurrentPageMenu] = useState(1);

  const [menuBranchId, setMenuBranchId] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [phone, setPhone] = useState("");
  const [tables, setTables] = useState([]); // Danh sách bàn khả dụng
  const [dialogOpenBooking, setDialogOpenBooking] = useState(false);
  const [selectedTable, setSelectedTable] = useState('');
  const [maPhieuDat, setMaPhieuDat] = useState(null);
  
  const [dialogOpenDelivery, setDialogOpenDelivery] = useState(false);
  const [address, setAddress] = useState(false);
  
  const rowsPerPage = 5;

  useEffect(() => {
    fetch("http://localhost:4000/branches")
      .then((res) => res.json())
      .then((data) => setBranches(data))
      .catch((err) => console.error("Failed to fetch branches:", err));

    fetch("http://localhost:4000/regions")
      .then((res) => res.json())
      .then((data) => setRegions(data))
      .catch((err) => console.error("Failed to fetch regions:", err));
  }, []);

  const applyFilters = () => {
    if (selectedBranch && selectedRegion) {
      alert("Vui lòng chỉ chọn 1 bộ lọc tại một thời điểm!");
      return;
    }

    const filtered = branches.filter(
      (branch) =>
        (!selectedBranch || branch.MA_CHI_NHANH === parseInt(selectedBranch)) &&
        (!selectedRegion || branch.KHU_VUC === selectedRegion)
    );
    setFilteredBranches(filtered);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSelectedBranch("");
    setSelectedRegion("");
    setFilteredBranches(branches);
    setCurrentPage(1);
  };

  const viewDetails = async (branchId) => {
    setDialogOpenInfo(true);
    try {
      const response = await axios.get(`http://localhost:4000/branches/${branchId}`);
      setBranchDetails(...response.data);
      console.log(branchDetails);
    } catch (error) {
      console.error("Failed to fetch branch details:", error);
    }
  };

  const viewMenu = (branchId) => {
    setMenuBranchId(branchId); // Lưu ID chi nhánh hiện tại
    setDialogOpenMenu(true);
  };
  
  // useEffect(() =>{
  //   console.log("menu:", menuDetails);
  // },[menuDetails]);

  const handleCloseDialog = () => {
    setDialogOpenInfo(false);
    setDialogOpenMenu(false);
    setBranchDetails(null);
    setCurrentPageMenu(1);
    setMenuBranchId(null); // Reset state menu
    setMaPhieuDat(null);
  };



  const handleNextPage = () => {
    if ((currentPage * rowsPerPage) < filteredBranches.length) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

const displayedBranches = filteredBranches && filteredBranches.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );


  const handleOpenBooking = (menuBranchId) => {
    setMenuBranchId(menuBranchId); // Lưu mã chi nhánh
    setDialogOpenBooking(true);
  };

  const fetchAvailableTables = async () => {
    console.log("1",menuBranchId);
    console.log("2",people);
    console.log("3",date);
    const nextDate = addDays(date, 1);
    console.log("3",nextDate);

    try {
      const response = await axios.get(`http://localhost:4000/tables/booking-online/available-tables`, {
        params:{menuBranchId,
        people,
        nextDate,}
      });
      if(response.status === 200){
        console.log(response.data);
        setTables(response.data);
      }
    } catch (error) {
      console.error("Lỗi khi lấy danh sách bàn khả dụng:", error);
      alert("Không thể lấy danh sách bàn khả dụng. Vui lòng thử lại.");
    }
  };

  const handleCloseBooking = () => {
    setMenuBranchId("");
    setDate("");
    setPeople("");
    setTime("");
    setNote("");
    setPhone("");
    setTables([]);
    setSelectedTable(null);
    setDialogOpenBooking(false);
    setDialogOpenDelivery(false);
  };
  
  const handleSubmit = async () => {
    if (!selectedTable || !menuBranchId || !date || !people || !time || !phone) {
      alert("Vui lòng điền đầy đủ thông tin trước khi gửi đặt bàn!");
      return;
    }

    const nextDate = addDays(date, 1);
    try {
      const response = await axios.post('http://localhost:4000/submitBooking', {
        ma_ban: selectedTable,
        ma_chi_nhanh: menuBranchId,
        ngay_dat: nextDate,
        so_luong_khach: people,
        gio_den: time,
        ghi_chu: note,
        sdt_kh: phone
      });

      if (response.status === 200) {
        alert("Đặt bàn thành công, có chọn trước 1 số món để nhà hàng chuẩn bị");
        console.log("Đặt bàn thành công!");
        const {ma_phieu_dat} = response.data;
        console.log("Ma phieu dat: ", ma_phieu_dat);
        setMaPhieuDat(ma_phieu_dat);

        try {
          console.log("Ma phieu dat: ", ma_phieu_dat);
          const response = await axios.post('http://localhost:4000/tables/DatBanOff/CreateInvoice', {
  
            ma_phieu_dat: ma_phieu_dat      // mã phiếu đặt
          });
  
          if (response.status === 200) {
            console.log("Kết quả", response.data);
          }
        } catch (error) {
          console.error("Đặt bàn thất bại", error);
          // Xử lý lỗi khi gửi API
        }
        setDialogOpenMenu(true);

        setDate("");
        setPeople("");
        setTime("");
        setNote("");
        setPhone("");
        setTables([]);
        setSelectedTable(null);
        setDialogOpenBooking(false);
        // Thực hiện các hành động khác nếu cần như đóng modal hoặc reset form
      } else {
        console.error("Đã xảy ra lỗi khi đặt bàn");
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
    }
  };

  const handleOpenDelivery = (menuBranchId) => {
    setMenuBranchId(menuBranchId);
    setDialogOpenDelivery(true);
  }

  const handleSubmitDelivery = async () => {
    const nextDate = addDays(date, 1);

    console.log("1",menuBranchId);
    console.log("2",time);
    console.log("3",address);
    console.log("4",nextDate);
    console.log("5",note);
    console.log("6",phone);
    if ( !menuBranchId || !date || !address || !time || !phone) {
      alert("Vui lòng điền đầy đủ thông tin trước khi đặt món !");
      return;
    }

    try {
      const response = await axios.post('http://localhost:4000/submitDelivery', {
        ma_chi_nhanh: menuBranchId,
        ngay_giao_hang: nextDate,
        gio_giao_hang: time,
        ghi_chu: note,
        sdt_kh: phone,
        dia_chi: address
      });

      if (response.status === 200) {
        alert("Tạo phiếu thành công, tiến hành thêm món");
        console.log("Tạo phiếu thành công!");
        const {ma_phieu_dat} = response.data;
        console.log("Ma phieu dat: ", ma_phieu_dat);
        setMaPhieuDat(ma_phieu_dat);

        try {
          console.log("Ma phieu dat: ", ma_phieu_dat);
          const response = await axios.post('http://localhost:4000/tables/DatBanOff/CreateInvoice', {
  
            ma_phieu_dat: ma_phieu_dat      // mã phiếu đặt
          });
  
          if (response.status === 200) {
            console.log("Kết quả", response.data);
          }
        } catch (error) {
          console.error("Đặt bàn thất bại", error);
          // Xử lý lỗi khi gửi API
        }
        setDialogOpenMenu(true);

        setDate("");
        setTime("");
        setNote("");
        setPhone("");
        setDialogOpenDelivery(false);
        // Thực hiện các hành động khác nếu cần như đóng modal hoặc reset form
      } else {
        console.error("Đã xảy ra lỗi khi đặt bàn");
      }
    } catch (error) {
      console.error("Lỗi kết nối:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Thông Tin Chi Nhánh</h1>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <FormControl style={{ minWidth: 200 }}>
          <InputLabel>Chi Nhánh</InputLabel>
          <Select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            onOpen={(e) => e.preventDefault()}
          >
            <MenuItem value="">Tất Cả</MenuItem>
            {branches.map((branch) => (
              <MenuItem key={branch.MA_CHI_NHANH} value={branch.MA_CHI_NHANH}>
                {branch.TEN_CHI_NHANH}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl style={{ minWidth: 200 }}>
          <InputLabel>Khu Vực</InputLabel>
          <Select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            onOpen={(e) => e.preventDefault()}
          >
            <MenuItem value="">Tất Cả</MenuItem>
            {regions.map((region) => (
              <MenuItem key={region.KHU_VUC} value={region.KHU_VUC}>
                {region.KHU_VUC}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <div>
          <Button variant="contained" color="primary" onClick={applyFilters} style={{ marginRight: 10 }}>
            Áp dụng bộ lọc
          </Button>
          <Button variant="outlined" onClick={resetFilters}>
            Reset
          </Button>
        </div>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: 'primary.light' }}>
            <TableRow>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Mã chi nhánh</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Khu Vực</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Tên chi nhánh</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Chi tiết thông tin</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Thực đơn</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Đặt bàn</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>Giao hàng tận nơi</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedBranches.map((branch) => (
              <TableRow key={branch.MA_CHI_NHANH}>
                <TableCell align="center">{branch.MA_CHI_NHANH}</TableCell>
                <TableCell align="center">{branch.KHU_VUC}</TableCell>
                <TableCell align="center">{branch.TEN_CHI_NHANH}</TableCell>
                <TableCell align="center">
                  <Button variant="contained" color="primary" onClick={() => viewDetails(branch.MA_CHI_NHANH)}>
                    Xem chi tiết
                  </Button>
                </TableCell>
                <TableCell align="center">
                  <Button variant="contained" color="secondary" onClick={() => viewMenu(branch.MA_CHI_NHANH)}>
                    Xem thực đơn
                  </Button>
                </TableCell>
                <TableCell align="center">
                  <Button variant="contained" color="primary" onClick={() => handleOpenBooking(branch.MA_CHI_NHANH)}>
                    Đặt bàn
                  </Button>
                </TableCell>
                <TableCell align="center">
                  <Button variant="contained" color="primary" onClick={() => handleOpenDelivery(branch.MA_CHI_NHANH)}>
                    Đặt ngay
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpenInfo} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <StyledPaper>
          <DialogTitle>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              Thông Tin Chi Nhánh
            </Typography>
          </DialogTitle>
          <DialogContent>
            {branchDetails ? (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                }}
              >
                {[ // Mapping fields for the dialog
                  {
                    label: "Tên Chi Nhánh",
                    value: branchDetails.TEN_CHI_NHANH,
                  },
                  {
                    label: "Địa Chỉ",
                    value: branchDetails.DIA_CHI,
                  },
                  {
                    label: "Thời Gian Mở Cửa",
                    value: new Date(branchDetails.THOI_GIAN_MO_CUA).toLocaleTimeString(),
                  },
                  {
                    label: "Thời Gian Đóng Cửa",
                    value: new Date(branchDetails.THOI_GIAN_DONG_CUA).toLocaleTimeString(),
                  },
                  {
                    label: "Số Điện Thoại",
                    value: branchDetails.SDT_CN,
                  },
                  {
                    label: "Có Bãi Xe Máy",
                    value: branchDetails.CO_BAI_XE_MAY ? "Có" : "Không",
                  },
                  {
                    label: "Có Bãi Xe Hơi",
                    value: branchDetails.CO_BAI_XE_HOI ? "Có" : "Không",
                  },
                  {
                    label: "Mã Thực Đơn",
                    value: branchDetails.MA_THUC_DON,
                  },
                  {
                    label: "EID",
                    value: branchDetails.EID || "N/A",
                  },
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
          </DialogContent>
        </StyledPaper>
        <Box sx={{ display: "flex", justifyContent: "center", padding: 2 }}>
          <Button variant="contained" color="primary" onClick={handleCloseDialog}>
            Đóng
          </Button>
        </Box>
      </Dialog>
      
      <Dialog open={dialogOpenMenu} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <MenuDetails branchId={menuBranchId} open={dialogOpenMenu} onClose={handleCloseDialog} maPhieuDat={maPhieuDat}/>
      </Dialog>

      <Dialog open={dialogOpenBooking} onClose={handleCloseBooking} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6">Đặt Bàn</Typography>
        </DialogTitle>
        <DialogContent>
          <Paper elevation={3} sx={{ padding: 3, marginTop: 2 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Chọn ngày"
                value={date}
                onChange={(newValue) => setDate(newValue)}
                shouldDisableDate={(date) => date < new Date()} // không cho chọn ngày trước ngày hiện tại
                minDate={new Date().setDate(new Date().getDate() + 2)} // cho phép chọn từ 2 ngày sau ngày hiện tại
              />
            </LocalizationProvider>
            <TextField
                label="Số lượng người"
                type="number"
                value={people}
                onChange={(e) => setPeople(Math.min(e.target.value, 8))}
              />
              <Tooltip title="Nếu đặt quá 8 người vui lòng liên hệ trực tiếp">
                <IconButton>
                  <HelpIcon />
                </IconButton>
              </Tooltip>
              <Button variant="contained" color="primary" onClick={fetchAvailableTables}>
                Lấy danh sách bàn khả dụng
              </Button>
              <Typography variant="h6">Danh sách bàn khả dụng:</Typography>
                {tables.length > 0 ? (
                  <Select
                    value={selectedTable}
                    onChange={(event) => setSelectedTable(event.target.value)}
                    displayEmpty
                    renderValue={(selected) => (selected ? `Bàn ${selected}` : 'Chọn bàn...')}
                  >
                    {tables.map((table) => (
                      <MenuItem key={table.id} value={table.MA_BAN}>
                        Bàn {table.MA_BAN}
                      </MenuItem>
                    ))}
                  </Select>
                ) : (
                  <Typography>Không có bàn khả dụng</Typography>
                )}
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <TimePicker
                  label="Giờ đến"
                  value={time}
                  onChange={(newValue) => setTime(newValue)}
                  minutesStep={5} // Cài đặt bước nhảy phút (cứ 5 phút 1 lần)
                />
              </LocalizationProvider>
              <TextField
                label="Ghi chú"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <TextField
                label="Số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Box>
          </Paper>
        </DialogContent>
        <Box sx={{ display: "flex", justifyContent: "flex-end", padding: 2 }}>
          <Button variant="outlined" onClick={handleCloseBooking}>Hủy</Button>
          <Button
            variant="contained"
            color="primary"
            sx={{ marginLeft: 2 }}
            onClick={handleSubmit}
          >
            Gửi đặt bàn
          </Button>
        </Box>
      </Dialog>

      <Dialog open={dialogOpenMenu} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <MenuDetails branchId={menuBranchId} open={dialogOpenMenu} onClose={handleCloseDialog} maPhieuDat={maPhieuDat}/>
      </Dialog>

      <Dialog open={dialogOpenDelivery} onClose={handleCloseBooking} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6">Đặt giao tận nơi</Typography>
        </DialogTitle>
        <DialogContent>
          <Paper elevation={3} sx={{ padding: 3, marginTop: 2 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Chọn ngày giao"
                value={date}
                onChange={(newValue) => setDate(newValue)}
                shouldDisableDate={(date) => date < new Date()} // không cho chọn ngày trước ngày hiện tại
                minDate={new Date().setDate(new Date().getDate())} // cho phép chọn từ 2 ngày sau ngày hiện tại
              />
            </LocalizationProvider>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <TimePicker
                  label="Giờ giao "
                  value={time}
                  onChange={(newValue) => setTime(newValue)}
                  minutesStep={5} // Cài đặt bước nhảy phút (cứ 5 phút 1 lần)
                />
              </LocalizationProvider>
            <TextField
                label="Địa chỉ"
        
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <TextField
                label="Số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <TextField
                label="Ghi chú"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

            </Box>
          </Paper>
        </DialogContent>
        <Box sx={{ display: "flex", justifyContent: "flex-end", padding: 2 }}>
          <Button variant="outlined" onClick={handleCloseBooking}>Hủy</Button>
          <Button
            variant="contained"
            color="primary"
            sx={{ marginLeft: 2 }}
            onClick={handleSubmitDelivery}
          >
            Thêm món
          </Button>
        </Box>
        </Dialog>


      <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <Button variant="outlined" onClick={handlePreviousPage} disabled={currentPage === 1}>
          Trước
        </Button>
        <Typography variant="body1">
          Trang {currentPage} / {Math.ceil(filteredBranches.length / rowsPerPage)}
        </Typography>
        <Button variant="outlined" onClick={handleNextPage} disabled={(currentPage * rowsPerPage) >= filteredBranches.length}>
          Tiếp
        </Button>
      </Box>
    </div>
  );
};

export default Branch_Info;
