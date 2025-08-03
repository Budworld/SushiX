# 🍣 SuShiX Restaurant Management System

A full-featured restaurant management system for a restaurant chain operating across multiple provinces. The system supports table reservations, dine-in orders, delivery, membership point system, staff assignment, and analytics.

## 🚀 Features

### 🔐 Role-based Access
- **Customer**
  - Place dine-in / delivery / pre-order.
  - View past orders and reservations.
- **Guest**
  - Place orders like customers but **cannot** view past orders/reservations.
- **Staff**
  - Manage on-site orders, assign tables, and serve delivery / pre-orders.
- **Admin**
  - Manage staff assignment to branches.
  - View dashboards and modify system-wide data.

### 📅 Reservation System
- Automatically matches party size with available tables.
- Searches for availability across branches by date and time.
- Rejects reservations if the restaurant is closed or fully booked.

### 📦 Ordering System
- Dine-in: assign tables and track on-site orders.
- Delivery: enter address and delivery time.
- Pre-order: schedule future dine-in or pickup orders.

### 🎁 Membership System
- Customers can earn and redeem points (demo feature).
- Membership tier affects available discounts and point rewards.

### 📊 Admin Dashboard
- Daily / monthly revenue charts.
- Top-selling dishes.
- Branch-wise order statistics.

## 🧠 Tech Stack

| Layer         | Technology             |
|---------------|------------------------|
| Frontend      | React (Vite), Ant Design |
| Backend       | Node.js (NestJS)       |
| Database      | MS SQL Server          |
| Authentication| JWT                    |
| Tools         | GitHub, Google Docs    |

## 🧱 Database Design

- Optimized with indexes on frequent queries: order history, top dishes.
- ERD includes: Customer, Reservation, MenuItem, Branch, Staff, Order, Invoice, Membership, etc.
- Supports multiple branches, regions, and dynamic table assignment.

## 📁 Project Structure

