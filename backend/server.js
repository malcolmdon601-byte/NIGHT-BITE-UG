const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock Database (Since MongoDB isn't connected yet)
const menuItems = [
  { id: 1, name: "Classic Nyanya Mbisi Rolex", category: "Rolex", price: 5000 },
  { id: 2, name: "Double Chicken Rolex", category: "Rolex", price: 12000 },
  { id: 3, name: "Sausage Rolex", category: "Rolex", price: 6000 },
  { id: 4, name: "Beef Kikomando", category: "Kikomando", price: 8000 },
  { id: 5, name: "Beans Kikomando", category: "Kikomando", price: 4000 },
  { id: 6, name: "Beef Muchomo", category: "Street Food", price: 10000 },
  { id: 7, name: "TV Chicken & Chips", category: "Street Food", price: 15000 },
  { id: 8, name: "Beef Samosas (Pair)", category: "Street Food", price: 2000 },
  { id: 9, name: "Fresh Passion Juice", category: "Drinks", price: 3000 },
  { id: 10, name: "Coca-Cola 500ml", category: "Drinks", price: 2500 },
  { id: 11, name: "Pepsi 500ml", category: "Drinks", price: 2500 },
  { id: 12, name: "Sprite 500ml", category: "Drinks", price: 2500 },
  { id: 13, name: "Doritos Nacho Cheese", category: "Snacks", price: 6000 },
  { id: 14, name: "Pringles Original", category: "Snacks", price: 12000 }
];

let orders = [];

// API Routes

// 1. Get Menu
app.get('/api/menu', (req, res) => {
  res.json({ success: true, count: menuItems.length, data: menuItems });
});

// 2. Place an Order
app.post('/api/orders', (req, res) => {
  const { items, totalAmount, paymentMethod, deliveryAddress } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, error: 'Order must contain items' });
  }

  const newOrder = {
    id: orders.length + 1,
    items,
    totalAmount,
    paymentMethod,
    deliveryAddress,
    status: 'Confirmed', // Statuses: Confirmed, Preparing, On The Way, Delivered
    createdAt: new Date()
  };

  orders.push(newOrder);
  res.status(201).json({ success: true, message: 'Order placed successfully', data: newOrder });
});

// 3. Get Order Status
app.get('/api/orders/:id', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  res.json({ success: true, data: order });
});

// 4. Mock Payment Webhook (e.g., MTN MoMo / Airtel)
app.post('/api/payments/webhook', (req, res) => {
  const { transactionId, status, orderId } = req.body;
  console.log(`Payment Webhook Received: Order ${orderId}, Status ${status}`);
  // Handle payment verification here
  res.status(200).json({ success: true, message: 'Webhook received' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`- GET  /api/menu`);
  console.log(`- POST /api/orders`);
  console.log(`- GET  /api/orders/:id`);
});
