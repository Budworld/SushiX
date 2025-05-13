import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Rating,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
  TextField,
  Box,
} from '@mui/material';

const Payment = ({ MaPhieuDat, openDialog, onClose, MaBan, LoaiPhieu }) => {
  const [items, setItems] = useState([]);
  const [haveMembershipCard, setHaveMembershipCard] = useState(0);
  const [membershipPoints, setMembershipPoints] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [usePoints, setUsePoints] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false); // State để hiển thị hộp thoại xác nhận
  const [invoice, setInvoice] = useState(null);
  const [SDT_KH, setSDT_KH] = useState(null);

  const [showRatingDialog, setShowRatingDialog] = useState(false);
  const [serviceScore, setServiceScore] = useState(0);
  const [locationScore, setLocationScore] = useState(0);
  const [foodScore, setFoodScore] = useState(0);
  const [ambianceScore, setAmbianceScore] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState('');
  

  const fetchDetails = async () => {
    try{
        const response = await axios.get(`http://localhost:4000/tables/Invoice`,{
            params: {MaPhieuDat},
        });
        
        if(response.status === 200) {
            const {MaHoaDon} = response.data;
            console.log("Mã hóa đơn: ", MaHoaDon);
            
            setInvoice(MaHoaDon);
        }
        
    } catch (error) {
        console.error("Lỗi khi lấy hóa đơn: ",error);
    }
    try {
      const response = await axios.get(`http://localhost:4000/tables/ChiTietPhieuDat`, {
        params: { MaPhieuDat },
      });
      setItems(response.data);
      calculateTotal(response.data);
    } catch (error) {
      console.error('Lỗi khi lấy chi tiết món ăn:', error);
    }

    try {
      const response = await axios.get(`http://localhost:4000/tables/KiemTraTheThanhVien`, {
        params: { MaPhieuDat },
      });

      if (response.status === 200) {
        const { KetQua, Recordset } = response.data;
        setHaveMembershipCard(KetQua);
        if (Recordset && Recordset[0]) {
          setSDT_KH(Recordset[0].SDT_KH || 0);
          setMembershipPoints(Recordset[0].DIEM || 0);
        }
      }
    } catch (error) {
      console.error('Lỗi khi kiểm tra thẻ thành viên: ', error);
    }
  };

  const calculateTotal = (items) => {
    const total = items.reduce((acc, item) => acc + item.GIA * item.SO_LUONG, 0);
    setTotalAmount(total);
    setFinalAmount(total); // Mặc định tổng tiền bằng tổng tiền gốc
  };

    const handlePointsChange = (points) => {
        if (points > membershipPoints) {
        alert('Số điểm muốn dùng vượt quá số điểm hiện có!');
        setUsePoints(0);
        setDiscount(0);
        setFinalAmount(totalAmount);
        return;
        } 
        if (points > totalAmount / 100000) {
        alert('Số điểm muốn dùng vượt quá số điểm có thể áp dụng cho tổng tiền!');
        setUsePoints(0);
        setDiscount(0);
        setFinalAmount(totalAmount);
        return;
        }
  
    const calculatedDiscount = points * 100000;
    setDiscount(calculatedDiscount);
    setFinalAmount(totalAmount - calculatedDiscount);
    setUsePoints(points);
  };
  
  const confirmPayment= async() => {
    if (usePoints > membershipPoints || usePoints > totalAmount / 100000) {
        alert('Số điểm sử dụng không hợp lệ. Vui lòng kiểm tra lại!');
        return;
      }
    console.log("Usepoint: ",usePoints);
    console.log("MaHoaDon:", invoice);
    console.log("SDT_KH: ", SDT_KH);
    try {
        
        const response = await axios.post('http://localhost:4000/tables/Payment', {

          ma_hoa_don: invoice,
          sdt_kh_thanh_toan: SDT_KH,
          diem_su_dung: usePoints,
          ma_ban: MaBan
        });

        if (response.status === 200) {
            const {KetQua} = response.data;
            console.log("Kết quả", KetQua);
            if(KetQua === 1) alert("Thanh toán thành công");
            else {alert("Đã xảy ra lỗi khi thanh toán"); }

        }
      } catch (error) {
        console.error("Thanh toán thất bại", error);
        // Xử lý lỗi khi gửi API
      }
    setShowConfirmDialog(false);
    // setInvoice(null);
    // setSDT_KH(null);
    // setUsePoints(null);

    setShowRatingDialog(true); // Hiển thị hộp thoại đánh giá
  };

  const submitFeedback = async () => {
    try {
      const response = await axios.post('http://localhost:4000/tables/Feedback', {
        diem_phuc_vu: serviceScore,
        diem_vi_tri: locationScore,
        diem_mon_an: foodScore,
        diem_khong_gian: ambianceScore,
        binh_luan: feedbackComment,
        ma_hoa_don: invoice,
      });
  
      if (response.status === 200) {
        alert('Cảm ơn bạn đã đánh giá dịch vụ!');
        onClose();
        setShowRatingDialog(false);
        setServiceScore(0);
        setLocationScore(0);
        setFoodScore(0);
        setAmbianceScore(0);
        setFeedbackComment('');
        setInvoice(null);
        setSDT_KH(null);
        setUsePoints(null);
      } else {
        alert('Đánh giá thất bại. Vui lòng thử lại.');
      }
    } catch (error) {
      console.error('Lỗi khi gửi đánh giá:', error);
      alert('Đã xảy ra lỗi. Vui lòng thử lại.');
    }
  };
  
  

  useEffect(() => {
    if (MaPhieuDat && openDialog) {
      fetchDetails();
    }
  }, [MaPhieuDat, openDialog]);

  return (
    <>
      <Dialog
        open={openDialog}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          style: {
            borderRadius: '15px',
            padding: '20px',
            minHeight: '600px',
            minWidth: '800px',
            backgroundColor: '#f8f9fa',
          },
        }}
      >
        <DialogTitle>
          <Typography variant="h5" align="center" style={{ fontWeight: 'bold' }}>
            Thanh Toán Cho Bàn Ăn Số {MaBan}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <TableContainer component={Paper} elevation={3} sx={{ maxWidth: 800, margin: '0 auto', borderRadius: '10px' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#343a40' }}>
                  <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>
                    Món ăn
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>
                    Số lượng
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>
                    Đơn giá (VNĐ)
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: 'bold', color: 'white' }}>
                    Tổng tiền (VNĐ)
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item, index) => (
                  <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? '#f1f3f5' : '#ffffff' }}>
                    <TableCell align="center">{item.TEN_MON_AN}</TableCell>
                    <TableCell align="center">{item.SO_LUONG}</TableCell>
                    <TableCell align="center">{item.GIA.toLocaleString('vi-VN')} VNĐ</TableCell>
                    <TableCell align="center">{(item.GIA * item.SO_LUONG).toLocaleString('vi-VN')} VNĐ</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box mt={3} textAlign="right">
            <Typography style={{ fontWeight: 'bold', fontSize: '1.2rem', display: 'inline-block', marginRight: '40px' }}>
              Tổng số lượng: {items.reduce((acc, item) => acc + item.SO_LUONG, 0)}
            </Typography>
            <Typography style={{ fontWeight: 'bold', fontSize: '1.4rem', color: 'red', display: 'inline-block' }}>
              Tổng tiền: {totalAmount.toLocaleString('vi-VN')} VNĐ
            </Typography>
          </Box>
          {haveMembershipCard === 1 && (
            <Box mt={3}>
              <TextField
                label="Số điểm muốn dùng"
                type="number"
                variant="outlined"
                value={usePoints}
                onChange={(e) => handlePointsChange(Number(e.target.value))}
                InputProps={{ inputProps: { min: 0 } }}
                sx={{ flex: 1, marginRight: 2 }}
              />
              <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#6c757d', mt: 2 }}>
                Điểm hiện có: {membershipPoints}
              </Typography>
              <Typography variant="body1" sx={{ mt: 2 }}>
                Số tiền giảm: {discount.toLocaleString('vi-VN')} VNĐ
              </Typography>
              <Typography variant="h6" sx={{ color: 'green', fontWeight: 'bold' }}>
                Tổng tiền sau giảm: {finalAmount.toLocaleString('vi-VN')} VNĐ
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} variant="outlined" color="error" sx={{ fontWeight: 'bold' }}>
            Hủy
          </Button>
          <Button
            onClick={() =>setShowConfirmDialog(true)} // Hiển thị hộp thoại xác nhận
            variant="contained"
            color="primary"
            sx={{ fontWeight: 'bold' }}
          >
            Thanh Toán
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog xác nhận */}
      <Dialog open={showConfirmDialog} onClose={() => setShowConfirmDialog(false)}>
        <DialogTitle>Xác Nhận Thanh Toán</DialogTitle>
        <DialogContent>
          <Typography>
            Xác nhận thanh toán với số tiền{' '}
            <span style={{ fontWeight: 'bold', color: 'red' }}>{finalAmount.toLocaleString('vi-VN')} VNĐ</span>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowConfirmDialog(false)} color="error" variant="outlined">
            Hủy
          </Button>
          <Button
            onClick={confirmPayment}
            color="primary"
            variant="contained"
          >
            Xác Nhận
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog 
        open={showRatingDialog} 
        onClose={() => setShowRatingDialog(false)} 
        maxWidth="md" // Kích thước rộng hơn (sm, md, lg, xl)
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h4" align="center" sx={{fontWeight: 'bold'}}>
            Đánh giá dịch vụ nhà hàng SuShiX sau thanh toán thành công
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '24px', // Tăng khoảng cách giữa các phần tử
              padding: '16px', // Thêm padding để phiếu đánh giá trông thoáng hơn
            }}
          >
            <Typography variant="h6">Điểm phục vụ:</Typography>
            <Rating
              value={serviceScore}
              onChange={(event, newValue) => setServiceScore(newValue)}
              max={5}
              size="large" // Tăng kích thước rating
            />
            <Typography variant="h6">Điểm vị trí:</Typography>
            <Rating
              value={locationScore}
              onChange={(event, newValue) => setLocationScore(newValue)}
              max={5}
              size="large"
            />
            <Typography variant="h6">Điểm món ăn:</Typography>
            <Rating
              value={foodScore}
              onChange={(event, newValue) => setFoodScore(newValue)}
              max={5}
              size="large"
            />
            <Typography variant="h6">Điểm không gian:</Typography>
            <Rating
              value={ambianceScore}
              onChange={(event, newValue) => setAmbianceScore(newValue)}
              max={5}
              size="large"
            />
            <TextField
              label="Bình luận"
              multiline
              rows={6} // Tăng chiều cao vùng nhập bình luận
              value={feedbackComment}
              onChange={(e) => setFeedbackComment(e.target.value)}
              fullWidth
              inputProps={{ style: { fontSize: '18px' } }} // Font chữ lớn hơn
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ padding: '16px' }}>
          <Button
            onClick={submitFeedback}
            variant="contained"
            color="primary"
            size="large"
            sx={{ fontSize: '18px', padding: '12px 24px' }}
          >
            Gửi
          </Button>
          <Button
            onClick={() => {
              setShowRatingDialog(false);
              onClose(); // Gọi thêm hàm onClose
            }}
            variant="outlined"
            size="large"
            sx={{ fontSize: '18px', padding: '12px 24px' }}
          >
            Hủy
          </Button>

        </DialogActions>
      </Dialog>



    </>
  );
};

export default Payment;
