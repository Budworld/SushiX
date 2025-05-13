import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './routes'; // Import các route
import axios from 'axios';

import { useContext, createContext } from 'react';
export const useUser = () => useContext(UserContext);

const UserContext = createContext();

const App = () => {
  const [userType, setUserType] = useState(null); // Quản lý trạng thái người dùng 

  useEffect(() => {
    // Ghi thời điểm truy cập
    const logAccess = async () => {
      try {
        await axios.post('http://localhost:4000/log-access');
        console.log('Thời điểm truy cập đã được ghi');
      } catch (error) {
        console.error('Lỗi ghi thời điểm truy cập:', error);
      }
    };

    logAccess();
  }, []);

  return (
    <UserContext.Provider value={{ userType, setUserType }}>
      <Router>
        <Header />  {/* Truyền userType vào Header */}
        <AppRoutes /> {/* Truyền setUserType để cập nhật trạng thái người dùng */}
        <Footer />
      </Router>
    </UserContext.Provider>
  );
};

export default App;
