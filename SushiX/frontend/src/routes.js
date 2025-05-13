import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage'; 
import PersonalInfo from './pages/customer/PersonalInfo';
import Order_History from './pages/customer/Order_History';
import Branch_Info from './pages/customer/Branch_Info';
import LoginPage from './pages/LoginPage'; 
import SignUpPage from './pages/SignUpPage'; 
import CreateMemberCard from './pages/employee/CreateMemberCard';
import TaoPhieuDatTaiCho from './pages/employee/TaoPhieuDatTaiCho'
import CheckBookingOnline from './pages/employee/CheckBookingOnline';
import RevenueDashboard from './pages/employee/RevenueData';
import BestSellingDashboard from './pages/employee/Best_Selling_Dashboard';
import EmployeeList from './pages/employee/Employee_List';
import AdminEmployeeList from './pages/employee/Admin_Employees_List';
import ViewDeliveryList from './pages/employee/Delivery_Order_List';
const AppRoutes = () => {  // Nhận setUserType từ props
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/personal-info" element={<PersonalInfo />} />
      <Route path="/order-history" element={<Order_History />} />
      <Route path="/create-membercard" element={<CreateMemberCard />} />
      <Route path="/Tao-phieu-dat-tai-cho" element={<TaoPhieuDatTaiCho />} />
      <Route path="/branch-info" element={<Branch_Info />} />
      <Route path="/login" element={<LoginPage  />} />       {/* Thêm setUserType */}
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/Check-booking-online" element={<CheckBookingOnline />} />
      <Route path="/Revenue-DashBoard" element={<RevenueDashboard />} />
      <Route path="/Best-Selling-DashBoard" element={<BestSellingDashboard />} />
      <Route path="/Employee-List" element={<EmployeeList />} />
      <Route path="/Admin-Employee-List" element={<AdminEmployeeList />} />
      <Route path="/Delivery-List" element={<ViewDeliveryList />} />


    </Routes>
  );
};

export default AppRoutes;
