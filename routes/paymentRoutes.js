// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// Define API routes
router.post('/create-order', paymentController.handleCreateOrder);
router.get('/order-status/:orderId', paymentController.getOrderStatus);
router.post('/payment-webhook', paymentController.handleWebhook);

module.exports = router;