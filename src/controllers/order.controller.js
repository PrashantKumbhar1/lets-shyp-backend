const store = require("../data/store");
const service = require("../services/order.service");

const createOrder = async (req, res) => {
  const order = await service.createOrder(req.body);
  res.status(201).json(order);
};

const updateOrderState = async (req, res) => {
  try {
    const order = await service.updateOrderState(req.params.id, req.body.state);
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getAllOrders = (req, res) => {
  res.json(store.orders);
};

module.exports = {
  createOrder,
  updateOrderState,
  getAllOrders
};
