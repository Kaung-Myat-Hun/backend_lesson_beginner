const express = require('express');
const router = express.Router();
const { getDailyReport, getDateRangeReport } = require('../controllers/reportController');
const { protect, admin } = require('../middleware/auth');

// Admin only routes
router.get('/daily', protect, admin, getDailyReport);
router.get('/range', protect, admin, getDateRangeReport);

module.exports = router;
