const express = require('express');
const router = express.Router();
const tableController = require('../controllers/tableController');

router.get('/info', tableController.getTableInfo);
router.get('/booking-online/available-tables', tableController.getAvailableTablesOnline);

module.exports = router;
