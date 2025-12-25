const express = require('express');
const router = express.Router();
const { bookTableOffline, getBookingDetail, addDishToBooking } = require('../domains/booking/controller/bookingOffline.controller');

router.post('/booking-offline', bookTableOffline);
router.get('/booking-offline/detail', getBookingDetail);
router.post('/booking-offline/add-dish', addDishToBooking);

module.exports = router;
