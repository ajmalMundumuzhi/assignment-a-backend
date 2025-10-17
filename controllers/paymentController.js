// controllers/paymentController.js
const orderModel = require('../models/orderModel');

const handleCreateOrder = (req, res) => {
    const amount = '1.00';
    const orderId = orderModel.createOrder(amount);

    const payeeAddress = 'your-actual-id@okaxis'; // ❗ IMPORTANT: Use your actual UPI ID
    const payeeName = 'Your Name';              // ❗ IMPORTANT: Use your name

    const transactionNote = `Payment for order ${orderId}`;
    const upiUrl = `upi://pay?pa=${payeeAddress}&pn=${payeeName}&am=${amount}&cu=INR&tn=${transactionNote}`;

    res.json({ orderId, upiUrl });
};

const getOrderStatus = (req, res) => {
    const { orderId } = req.params;
    const order = orderModel.findOrderById(orderId);

    if (order) {
        res.json({ status: order.status });
    } else {
        res.status(404).json({ error: 'Order not found' });
    }
};

const handleWebhook = (req, res) => {
    const { orderId, status } = req.body;
    const updatedOrder = orderModel.updateOrderStatus(orderId, status);

    if (updatedOrder) {
        res.status(200).send('Webhook received and status updated');
    } else {
        res.status(404).send('Order not found');
    }
};

module.exports = {
    handleCreateOrder,
    getOrderStatus,
    handleWebhook
};