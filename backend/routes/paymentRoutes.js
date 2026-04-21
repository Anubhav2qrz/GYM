const express = require('express');
const router = express.Router();
const { createPayment, getPayments, getMyPayments, exportPayments } = require('../controllers/paymentController');
const { protect, admin } = require('../middleware/auth');
router.use(protect);
router.get('/my', getMyPayments);
router.get('/export', admin, exportPayments);
router.route('/').get(admin, getPayments).post(admin, createPayment);
module.exports = router;
