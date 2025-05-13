import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import { Pie } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PieController,
} from 'chart.js';

// Đăng ký các module của Chart.js
ChartJS.register(Title, Tooltip, Legend, ArcElement, PieController);

const createChartOptions = (title) => ({
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    title: {
      display: true,
      text: title,
      font: { size: 18 },
    },
  },
});

const BestSellingDashboard = () => {
  const [dailyData, setDailyData] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [quarterlyData, setQuarterlyData] = useState(null);
  const [yearlyData, setYearlyData] = useState(null);

  const [dailyTotal, setDailyTotal] = useState(0);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [quarterlyTotal, setQuarterlyTotal] = useState(0);
  const [yearlyTotal, setYearlyTotal] = useState(0);

  useEffect(() => {
    const MA_CHI_NHANH = localStorage.getItem('MA_CHI_NHANH');

    if (!MA_CHI_NHANH) {
      console.error('MA_CHI_NHANH không tìm thấy trong localStorage.');
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch dữ liệu
        const [
          dailyResponse,
          monthlyResponse,
          quarterlyResponse,
          yearlyResponse,
          dailyTotalResponse,
          monthlyTotalResponse,
          quarterlyTotalResponse,
          yearlyTotalResponse,
        ] = await Promise.all([
          axios.get(`http://localhost:4000/best-selling/daily?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/best-selling/monthly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/best-selling/quarterly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/best-selling/yearly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/total-sales/daily?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/total-sales/monthly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/total-sales/quarterly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/total-sales/yearly?ma_chi_nhanh=${MA_CHI_NHANH}`),
        ]);

        const transformData = (responseData, total) => {
          const displayedTotal = responseData.reduce((sum, item) => sum + item.soLuongBan, 0);
          const otherQuantity = total - displayedTotal;

          const labels = responseData.map(item => item.tenMonAn);
          const data = responseData.map(item => item.soLuongBan);

          // Thêm mục "Khác" nếu cần
          if (otherQuantity > 0) {
            labels.push('Khác');
            data.push(otherQuantity);
          }

          return {
            labels,
            datasets: [
              {
                label: 'Số lượng bán',
                data,
                backgroundColor: [
                  '#FF6384', '#36A2EB', '#FFCE56', '#4CAF50', '#FFC107', '#9E9E9E', '#FF8C00',
                  '#B0BEC5', '#795548', '#9C27B0', '#03A9F4', '#CDDC39',
                ],
              },
            ],
          };
        };

        setDailyData(transformData(dailyResponse.data, dailyTotalResponse.data[0]?.SO_LUONG_TONG || 0));
        setMonthlyData(transformData(monthlyResponse.data, monthlyTotalResponse.data[0]?.SO_LUONG_TONG || 0));
        setQuarterlyData(transformData(quarterlyResponse.data, quarterlyTotalResponse.data[0]?.SO_LUONG_TONG || 0));
        setYearlyData(transformData(yearlyResponse.data, yearlyTotalResponse.data[0]?.SO_LUONG_TONG || 0));

        setDailyTotal(dailyTotalResponse.data[0]?.SO_LUONG_TONG || 0);
        setMonthlyTotal(monthlyTotalResponse.data[0]?.SO_LUONG_TONG || 0);
        setQuarterlyTotal(quarterlyTotalResponse.data[0]?.SO_LUONG_TONG || 0);
        setYearlyTotal(yearlyTotalResponse.data[0]?.SO_LUONG_TONG || 0);
        
      } catch (error) {
        console.error('Failed to fetch data', error);
      }
    };

    fetchData();
  }, []);

  const renderChart = (data, total, title) => {
    if (!data || data.labels.length === 0) {
      return <Typography>{`Không có đơn hàng cho ${title}`}</Typography>;
    }

    return (
      <>
        <Box sx={{ height: '300px' }}>
          <Pie data={data} options={createChartOptions(title)} />
        </Box>
        <Typography sx={{ mt: 2, fontWeight: 'bold', textAlign: 'center' }}>
          Tổng số lượng bán: {total}
        </Typography>
      </>
    );
  };

  return (
    <Box sx={{ m: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, textAlign: 'center', fontWeight: 'bold' }}>
        Best Selling Dishes Dashboard
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Daily Best Selling Dishes
              </Typography>
              {renderChart(dailyData, dailyTotal, 'Daily Best Selling Dishes')}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Monthly Best Selling Dishes
              </Typography>
              {renderChart(monthlyData, monthlyTotal, 'Monthly Best Selling Dishes')}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Quarterly Best Selling Dishes
              </Typography>
              {renderChart(quarterlyData, quarterlyTotal, 'Quarterly Best Selling Dishes')}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Yearly Best Selling Dishes
              </Typography>
              {renderChart(yearlyData, yearlyTotal, 'Yearly Best Selling Dishes')}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BestSellingDashboard;
