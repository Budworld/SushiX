const express = require('express');
const router = express.Router();
const tableController = require('../controllers/tableController');

router.get('/info', tableController.getTableInfo);
router.get('/ChiTietPhieuDat', tableController.getBookingDetail);
router.post('/DatBanOff', tableController.bookTableOffline);
router.post('/DatBanOff/CreateInvoice', tableController.createInvoiceOffline);
router.get('/Invoice', tableController.getInvoiceByBooking);
router.post('/ThemMonVaoPhieu', tableController.addDishToBooking);
router.get('/KiemTraTheThanhVien', tableController.checkMemberCard);
router.post('/Payment', tableController.payment);
router.post('/Feedback', tableController.feedback);
router.get('/booking-online/available-tables', tableController.getAvailableTablesOnline);

module.exports = router;
