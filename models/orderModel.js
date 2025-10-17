// models/orderModel.js
const { v4: uuidv4 } = require('uuid');

// In-memory "database"
const orders = {};

// Function to create and store a new order
const createOrder = (amount) => {
    const orderId = uuidv4();
    orders[orderId] = { amount, status: 'PENDING' };
    console.log(`Order created in Model: ${orderId}`);
    return orderId;
};

// Function to find an order by its ID
const findOrderById = (orderId) => {
    return orders[orderId];
};

// Function to update an order's status
const updateOrderStatus = (orderId, status) => {
    if (orders[orderId]) {
        orders[orderId].status = status;
        console.log(`Order status updated in Model: ${orderId} -> ${status}`);
        return orders[orderId];
    }
    return null;
};

module.exports = {
    createOrder,
    findOrderById,
    updateOrderStatus
};