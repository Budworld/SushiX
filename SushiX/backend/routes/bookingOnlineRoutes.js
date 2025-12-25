const express = require('express');
const router = express.Router();

const { submitBookingOnline, addDishToBookingOnline } = require('../domains/booking/controller/bookingOnline.controller');

router.post('/booking-online', submitBookingOnline);
router.post('/booking-online/add-dish', addDishToBookingOnline);

module.exports = router;
