import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import { Bar } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PieController
} from 'chart.js';

// Đăng ký các module của Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PieController);

const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: '',
      font: { size: 18 },
    },
  },
};

const RevenueDashboard = () => {
  const [dailyData, setDailyData] = useState(null);
  const [monthlyData, setMonthlyData] = useState(null);
  const [quarterlyData, setQuarterlyData] = useState(null);
  const [yearlyData, setYearlyData] = useState(null);

  useEffect(() => {
    // Lấy MA_CHI_NHANH từ localStorage
    const MA_CHI_NHANH = localStorage.getItem('MA_CHI_NHANH');

    if (!MA_CHI_NHANH) {
      console.error('MA_CHI_NHANH không tìm thấy trong localStorage.');
      return;
    }

    // Hàm fetch dữ liệu từ backend sử dụng axios
    const fetchData = async () => {
      try {
        const [dailyResponse, monthlyResponse, quarterlyResponse, yearlyResponse] = await Promise.all([
          axios.get(`http://localhost:4000/revenue/daily?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/revenue/monthly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/revenue/quarterly?ma_chi_nhanh=${MA_CHI_NHANH}`),
          axios.get(`http://localhost:4000/revenue/yearly?ma_chi_nhanh=${MA_CHI_NHANH}`),
        ]);



        setDailyData({
          labels: dailyResponse.data.labels.map(label => new Date(label).toLocaleDateString('vi-VN')),
          datasets: [
            {
              label: 'Doanh thu sản phẩm theo ngày',
              data: dailyResponse.data.data.map(item => item.doanhThuTruocGiam),
              backgroundColor: '#42A5F5',
              borderColor: '#1E88E5',
              borderWidth: 1,
            },
            {
              label: 'Doanh thu thực theo ngày',
              data: dailyResponse.data.data.map(item => item.doanhThuSauGiam),
              backgroundColor: '#1E88E5',
              borderColor: '#0D47A1',
              borderWidth: 1,
            }
          ],
        });

        setMonthlyData({
          labels: monthlyResponse.data.labels,
          datasets: [
            {
              label: 'Doanh thu sản phẩm theo tháng',
              data: monthlyResponse.data.data.map(item => item.doanhThuTruocGiam),
              backgroundColor: '#66BB6A',
              borderColor: '#43A047',
              borderWidth: 1,
            },
            {
              label: 'Doanh thu thực theo tháng',
              data: monthlyResponse.data.data.map(item => item.doanhThuSauGiam),
              backgroundColor: '#43A047',
              borderColor: '#2E7D32',
              borderWidth: 1,
            }
          ],
        });

        setQuarterlyData({
          labels: quarterlyResponse.data.labels,
          datasets: [
            {
              label: 'Doanh thu sản phẩm theo quý',
              data: quarterlyResponse.data.data.map(item => item.doanhThuTruocGiam),
              backgroundColor: '#FF7043',
              borderColor: '#D84315',
              borderWidth: 1,
            },
            {
              label: 'Doanh thu thực theo quý',
              data: quarterlyResponse.data.data.map(item => item.doanhThuSauGiam),
              backgroundColor: '#D84315',
              borderColor: '#BF360C',
              borderWidth: 1,
            }
          ],
        });

        setYearlyData({
          labels: yearlyResponse.data.labels,
          datasets: [
            {
              label: 'Doanh thu sản phẩm theo năm',
              data: yearlyResponse.data.data.map(item => item.doanhThuTruocGiam),
              backgroundColor: '#FFA726',
              borderColor: '#FB8C00',
              borderWidth: 1,
            },
            {
              label: 'Doanh thu thực theo năm',
              data: yearlyResponse.data.data.map(item => item.doanhThuSauGiam),
              backgroundColor: '#FB8C00',
              borderColor: '#F57C00',
              borderWidth: 1,
            }
          ],
        });

      } catch (error) {
        console.error('Failed to fetch data', error);
      }
    };

    fetchData();
  }, []);

  if (!dailyData || !monthlyData || !quarterlyData || !yearlyData) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ m: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, textAlign: 'center', fontWeight: 'bold' }}>
        Revenue Dashboard
      </Typography>
      <Grid container spacing={4}>
        {/* Biểu đồ doanh thu theo ngày */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Daily Revenue
              </Typography>
              <Box sx={{ height: '300px' }}>
                <Bar data={dailyData} options={{ ...chartOptions, plugins: { title: { text: 'Daily Revenue' } } }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Biểu đồ doanh thu theo tháng */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Monthly Revenue
              </Typography>
              <Box sx={{ height: '300px' }}>
                <Bar data={monthlyData} options={{ ...chartOptions, plugins: { title: { text: 'Monthly Revenue' } } }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Biểu đồ doanh thu theo quý */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Quarterly Revenue
              </Typography>
              <Box sx={{ height: '300px' }}>
                <Bar data={quarterlyData} options={{ ...chartOptions, plugins: { title: { text: 'Quarterly Revenue' } } }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Biểu đồ doanh thu theo năm */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                Yearly Revenue
              </Typography>
              <Box sx={{ height: '300px' }}>
                <Bar data={yearlyData} options={{ ...chartOptions, plugins: { title: { text: 'Yearly Revenue' } } }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default RevenueDashboard;
