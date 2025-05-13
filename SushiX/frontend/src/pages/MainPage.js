// src/pages/MainPage.js
import React from 'react';
import { Box, Typography, Grid, Card, CardMedia, CardContent } from '@mui/material';

const branches = Array.from({ length: 22 }, (_, i) => `Chi nhánh ${i + 1}`);
const dishes = [
  'Sushi Cá Ngừ', 
  'Sushi Cá Hồi', 
  'Sushi Bạch Tuộc', 
  'Sushi Tôm', 
  'Sushi Cua Hoàng Đế', 
  'Sushi Cá Mập', 
  'Sushi Cá Trứng', 
  'Sushi Bơ', 
  'Sushi Lươn', 
  'Sushi Đùi Gà',
  'Sushi Nhím Biển', 
  'Sushi Hạt Diêm Mạch', 
  'Sushi Lê', 
  'Sushi Khoai Môn', 
  'Sushi Hạt Chia', 
  'Sushi Dưa Hấu', 
  'Sushi Cơm Cuộn Trứng', 
  'Sushi Rong Biển', 
  'Sushi Thịt Bò', 
  'Sushi Gà Teriyaki'
];

const sushiImages = [
  'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg',
  'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg',
  'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg',
  'https://images.pexels.com/photos/357743/pexels-photo-357743.jpeg',
  'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg',
  'https://images.pexels.com/photos/9415/food-salmon-teriyaki-sushi.jpg',
  'https://images.pexels.com/photos/236781/pexels-photo-236781.jpeg',
  'https://images.pexels.com/photos/1845393/pexels-photo-1845393.jpeg',
  'https://images.pexels.com/photos/3298182/pexels-photo-3298182.jpeg',
  'https://images.pexels.com/photos/3298183/pexels-photo-3298183.jpeg',
];

// Repeat images to cover 20 dishes
const repeatedImages = Array.from({ length: 20 }, (_, index) => sushiImages[index % sushiImages.length]);

const MainPage = () => {
  return (
    <Box
      sx={{
        margin: '20px',
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
        overflowY: 'auto',
        maxHeight: '90vh',
      }}
    >
      <Typography variant="h3" sx={{ marginBottom: '16px', textAlign: 'center', fontWeight: 'bold' }}>
        Chào mừng đến với SushiX
      </Typography>
      <Typography variant="h6" sx={{ marginBottom: '24px', textAlign: 'center' }}>
        Hệ thống với 22 chi nhánh và hàng trăm món ăn đa dạng
      </Typography>
      <Grid container spacing={4}>
        {repeatedImages.map((image, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ borderRadius: '8px', boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)' }}>
              <CardMedia
                component="img"
                height="200"
                image={image}
                alt={`Sushi ${index + 1}`}
                sx={{ borderRadius: '8px 8px 0 0' }}
              />
              <CardContent>
                <Typography variant="h6" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                  {dishes[index]}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MainPage;
