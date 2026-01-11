const orderService = require("../services/order.service");

exports.createOrder = async (req, res) => {
  try {
    const result = await orderService.createOrder(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const courierService = require("../services/courier.service");

exports.moveCourier = (req, res) => {
  try {
    const location = courierService.moveCourier(req.params.orderId);
    res.json({ location });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateOrderState = (req, res) => {
  try {
    const order = orderService.updateOrderState(
      req.params.id,
      req.body.state
    );
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
