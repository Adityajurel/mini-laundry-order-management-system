const express = require("express");
const { v4: uuidv4 } = require("uuid");
const orders = require("../data/orders");
const { calculateBill } = require("../utils/priceCalculator");

const router = express.Router();

router.post("/", (req, res) => {
  const { customerName, phone, garments } = req.body;

  const totalBill = calculateBill(garments);

  const newOrder = {
    id: uuidv4(),
    customerName,
    phone,
    garments,
    totalBill,
    status: "RECEIVED"
  };

  orders.push(newOrder);

  res.status(201).json(newOrder);
});

router.get("/", (req, res) => {
  res.json(orders);
});

router.put("/:id/status", (req, res) => {
  const { status } = req.body;

  const order = orders.find((o) => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = status;

  res.json(order);
});

router.get("/dashboard", (req, res) => {
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalBill,
    0
  );

  const statusCount = {
    RECEIVED: 0,
    PROCESSING: 0,
    READY: 0,
    DELIVERED: 0
  };

  orders.forEach((order) => {
    statusCount[order.status]++;
  });

  res.json({
    totalOrders,
    totalRevenue,
    statusCount
  });
});

module.exports = router;